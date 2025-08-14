var sq0 = E((GF) => {
    var DTB = GF && GF.__createBinding || (Object.create ? function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            Object.defineProperty(A, Z, {
                enumerable: !0,
                get: function() {
                    return B[Q]
                }
            })
        } : function(A, B, Q, Z) {
            if (Z === void 0) Z = Q;
            A[Z] = B[Q]
        }),
        WD8 = GF && GF.__setModuleDefault || (Object.create ? function(A, B) {
            Object.defineProperty(A, "default", {
                enumerable: !0,
                value: B
            })
        } : function(A, B) {
            A.default = B
        }),
        GTB = GF && GF.__importStar || function(A) {
            if (A && A.__esModule) return A;
            var B = {};
            if (A != null) {
                for (var Q in A)
                    if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) DTB(B, A, Q)
            }
            return WD8(B, A), B
        },
        JD8 = GF && GF.__exportStar || function(A, B) {
            for (var Q in A)
                if (Q !== "default" && !Object.prototype.hasOwnProperty.call(B, Q)) DTB(B, A, Q)
        },
        XD8 = GF && GF.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        };
    Object.defineProperty(GF, "__esModule", {
        value: !0
    });
    GF.supportsLanguage = GF.listLanguages = GF.highlight = void 0;
    var nv1 = GTB(hQ0()),
        VD8 = GTB(NOB()),
        KD8 = XD8(yOB()),
        iv1 = nq0();

    function aq0(A, B, Q) {
        if (B === void 0) B = {};
        switch (A.type) {
            case "text": {
                var Z = A.data;
                if (Q === void 0) return (B.default || iv1.DEFAULT_THEME.default || iv1.plain)(Z);
                return Z
            }
            case "tag": {
                var D = /hljs-(\w+)/.exec(A.attribs.class);
                if (D) {
                    var G = D[1],
                        F = A.childNodes.map(function(I) {
                            return aq0(I, B, G)
                        }).join("");
                    return (B[G] || iv1.DEFAULT_THEME[G] || iv1.plain)(F)
                }
                return A.childNodes.map(function(I) {
                    return aq0(I, B)
                }).join("")
            }
        }
        throw new Error("Invalid node type " + A.type)
    }

    function CD8(A, B) {
        if (B === void 0) B = {};
        var Q = VD8.parseFragment(A, {
            treeAdapter: KD8.default
        });
        return Q.childNodes.map(function(Z) {
            return aq0(Z, B)
        }).join("")
    }

    function FTB(A, B) {
        if (B === void 0) B = {};
        var Q;
        if (B.language) Q = nv1.highlight(A, {
            language: B.language,
            ignoreIllegals: B.ignoreIllegals
        }).value;
        else Q = nv1.highlightAuto(A, B.languageSubset).value;
        return CD8(Q, B.theme)
    }
    GF.highlight = FTB;

    function HD8() {
        return nv1.listLanguages()
    }
    GF.listLanguages = HD8;

    function zD8(A) {
        return !!nv1.getLanguage(A)
    }
    GF.supportsLanguage = zD8;
    GF.default = FTB;
    JD8(nq0(), GF)
});