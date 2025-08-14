var nq0 = E((l4) => {
    var GD8 = l4 && l4.__importDefault || function(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    };
    Object.defineProperty(l4, "__esModule", {
        value: !0
    });
    l4.parse = l4.stringify = l4.toJson = l4.fromJson = l4.DEFAULT_THEME = l4.plain = void 0;
    var ND = GD8(BTB()),
        FD8 = function(A) {
            return A
        };
    l4.plain = FD8;
    l4.DEFAULT_THEME = {
        keyword: ND.default.blue,
        built_in: ND.default.cyan,
        type: ND.default.cyan.dim,
        literal: ND.default.blue,
        number: ND.default.green,
        regexp: ND.default.red,
        string: ND.default.red,
        subst: l4.plain,
        symbol: l4.plain,
        class: ND.default.blue,
        function: ND.default.yellow,
        title: l4.plain,
        params: l4.plain,
        comment: ND.default.green,
        doctag: ND.default.green,
        meta: ND.default.grey,
        "meta-keyword": l4.plain,
        "meta-string": l4.plain,
        section: l4.plain,
        tag: ND.default.grey,
        name: ND.default.blue,
        "builtin-name": l4.plain,
        attr: ND.default.cyan,
        attribute: l4.plain,
        variable: l4.plain,
        bullet: l4.plain,
        code: l4.plain,
        emphasis: ND.default.italic,
        strong: ND.default.bold,
        formula: l4.plain,
        link: ND.default.underline,
        quote: l4.plain,
        "selector-tag": l4.plain,
        "selector-id": l4.plain,
        "selector-class": l4.plain,
        "selector-attr": l4.plain,
        "selector-pseudo": l4.plain,
        "template-tag": l4.plain,
        "template-variable": l4.plain,
        addition: ND.default.green,
        deletion: ND.default.red,
        default: l4.plain
    };

    function QTB(A) {
        var B = {};
        for (var Q = 0, Z = Object.keys(A); Q < Z.length; Q++) {
            var D = Z[Q],
                G = A[D];
            if (Array.isArray(G)) B[D] = G.reduce(function(F, I) {
                return I === "plain" ? l4.plain : F[I]
            }, ND.default);
            else B[D] = ND.default[G]
        }
        return B
    }
    l4.fromJson = QTB;

    function ZTB(A) {
        var B = {};
        for (var Q = 0, Z = Object.keys(B); Q < Z.length; Q++) {
            var D = Z[Q],
                G = B[D];
            B[D] = G._styles
        }
        return B
    }
    l4.toJson = ZTB;

    function ID8(A) {
        return JSON.stringify(ZTB(A))
    }
    l4.stringify = ID8;

    function YD8(A) {
        return QTB(JSON.parse(A))
    }
    l4.parse = YD8
});