var FB0 = E(($bA) => {
    Object.defineProperty($bA, "__esModule", {
        value: !0
    });
    $bA.iterator = $bA.getSymbolIterator = void 0;

    function wbA() {
        if (typeof Symbol !== "function" || !Symbol.iterator) return "@@iterator";
        return Symbol.iterator
    }
    $bA.getSymbolIterator = wbA;
    $bA.iterator = wbA()
});