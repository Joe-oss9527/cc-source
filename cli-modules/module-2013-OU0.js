var OU0 = E((W93, QEB) => {
    function RU0(A) {
        return A >= 48 && A <= 57
    }

    function BEB(A) {
        return A >= 65 && A <= 90 || A >= 97 && A <= 122
    }

    function Pe6(A) {
        return BEB(A) || RU0(A)
    }

    function Se6(A) {
        return RU0(A) || A >= 65 && A <= 70 || A >= 97 && A <= 102
    }
    QEB.exports = {
        isASCIIDigit: RU0,
        isASCIIAlpha: BEB,
        isASCIIAlphanumeric: Pe6,
        isASCIIHex: Se6
    }
});