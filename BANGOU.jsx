// Illustrator JSX スクリプト
// 選択したオブジェクトに対して左上から順に番号を振るツール（H1decal/H2decal切替対応 + GUIつき、mm指定）

var doc = app.activeDocument;
var sel = doc.selection;

if (sel.length === 0) {
    alert("オブジェクトを選択してから実行してね🥹");
} else {
    showUI();
}

function showUI() {
    var mmToPt = 2.83465;

    var win = new Window("dialog", "番号自動配置ツール🥹");
    win.orientation = "column";
    win.alignChildren = "left";

    win.add("statictext", undefined, "フォントサイズ（pt）:");
    var sizeInput = win.add("edittext", undefined, "12");
    sizeInput.characters = 10;

    win.add("statictext", undefined, "配置オフセット X（mm）:");
    var offsetXInput = win.add("edittext", undefined, "0");
    win.add("statictext", undefined, "配置オフセット Y（mm）:");
    var offsetYInput = win.add("edittext", undefined, "-3");

    var okBtn = win.add("button", undefined, "実行", { name: "ok" });
    var cancelBtn = win.add("button", undefined, "キャンセル", { name: "cancel" });

    okBtn.onClick = function () {
        win.close();
        runScript(parseFloat(sizeInput.text), parseFloat(offsetXInput.text) * mmToPt, parseFloat(offsetYInput.text) * mmToPt);
    };
    cancelBtn.onClick = function () {
        win.close();
    };

    win.center();
    win.show();
}

function runScript(fontSize, offsetX, offsetY) {
    var doc = app.activeDocument;
    var sel = doc.selection;

    var sorted = sel.slice().sort(function(a, b) {
        var ay = a.geometricBounds[1];
        var by = b.geometricBounds[1];
        if (Math.abs(ay - by) > 1) return by - ay;
        return a.geometricBounds[0] - b.geometricBounds[0];
    });

    var numberMap = {
        1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "0",
       11: "Q", 12: "W", 13: "E", 14: "R", 15: "T", 16: "Y", 17: "U", 18: "I", 19: "O", 20: "P",
       21: "A", 22: "S", 23: "D", 24: "F", 25: "G", 26: "H", 27: "J", 28: "K", 29: "L", 30: ";",
       31: "Z", 32: "X", 33: "C", 34: "V", 35: "B", 36: "N", 37: "M", 38: ",", 39: ".", 40: "/",
       41: "!", 42: "@", 43: "#", 44: "$", 45: "%", 46: "^", 47: "&", 48: "*", 49: "(", 50: ")",
       51: "=", 80: "?"
    };

    for (var i = 0; i < sorted.length; i++) {
        var obj = sorted[i];
        var num = i + 1;
        var keyChar = numberMap[num % 80] || "";
        var fontName = (num <= 80) ? "H1decal" : "H2decal";

        var text = doc.textFrames.add();
        text.contents = keyChar;
        text.textRange.characterAttributes.size = fontSize;
        text.textRange.characterAttributes.textFont = app.textFonts.getByName(fontName);

        var x = obj.geometricBounds[0] + offsetX;
        var y = obj.geometricBounds[1] + offsetY;
        text.position = [x, y];
    }

    alert("番号を配置したゆ🥹✨");
}
