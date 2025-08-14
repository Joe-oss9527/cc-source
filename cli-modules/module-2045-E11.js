var E11 = E((UwB) => {
    Object.defineProperty(UwB, "__esModule", {
        value: !0
    });
    UwB.createCrypto = eA8;
    UwB.hasBrowserCrypto = EwB;
    UwB.fromArrayBufferToHex = A28;
    var oA8 = VwB(),
        tA8 = zwB();

    function eA8() {
        if (EwB()) return new oA8.BrowserCrypto;
        return new tA8.NodeCrypto
    }

    function EwB() {
        return typeof window !== "undefined" && typeof window.crypto !== "undefined" && typeof window.crypto.subtle !== "undefined"
    }

    function A28(A) {
        return Array.from(new Uint8Array(A)).map((Q) => {
            return Q.toString(16).padStart(2, "0")
        }).join("")
    }
});