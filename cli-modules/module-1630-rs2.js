var rs2 = E((Hm5, ss2) => {
    var CK6 = 1 / 0,
        HK6 = "[object Symbol]",
        zK6 = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
        EK6 = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
        zP1 = "\\ud800-\\udfff",
        _s2 = "\\u0300-\\u036f\\ufe20-\\ufe23",
        xs2 = "\\u20d0-\\u20f0",
        vs2 = "\\u2700-\\u27bf",
        bs2 = "a-z\\xdf-\\xf6\\xf8-\\xff",
        UK6 = "\\xac\\xb1\\xd7\\xf7",
        wK6 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",
        $K6 = "\\u2000-\\u206f",
        qK6 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",
        fs2 = "A-Z\\xc0-\\xd6\\xd8-\\xde",
        hs2 = "\\ufe0e\\ufe0f",
        gs2 = UK6 + wK6 + $K6 + qK6,
        qJ0 = "['’]",
        NK6 = "[" + zP1 + "]",
        Os2 = "[" + gs2 + "]",
        HP1 = "[" + _s2 + xs2 + "]",
        us2 = "\\d+",
        LK6 = "[" + vs2 + "]",
        ms2 = "[" + bs2 + "]",
        ds2 = "[^" + zP1 + gs2 + us2 + vs2 + bs2 + fs2 + "]",
        $J0 = "\\ud83c[\\udffb-\\udfff]",
        MK6 = "(?:" + HP1 + "|" + $J0 + ")",
        cs2 = "[^" + zP1 + "]",
        NJ0 = "(?:\\ud83c[\\udde6-\\uddff]){2}",
        LJ0 = "[\\ud800-\\udbff][\\udc00-\\udfff]",
        Mt = "[" + fs2 + "]",
        ls2 = "\\u200d",
        Ts2 = "(?:" + ms2 + "|" + ds2 + ")",
        RK6 = "(?:" + Mt + "|" + ds2 + ")",
        Ps2 = "(?:" + qJ0 + "(?:d|ll|m|re|s|t|ve))?",
        Ss2 = "(?:" + qJ0 + "(?:D|LL|M|RE|S|T|VE))?",
        ps2 = MK6 + "?",
        is2 = "[" + hs2 + "]?",
        OK6 = "(?:" + ls2 + "(?:" + [cs2, NJ0, LJ0].join("|") + ")" + is2 + ps2 + ")*",
        ns2 = is2 + ps2 + OK6,
        TK6 = "(?:" + [LK6, NJ0, LJ0].join("|") + ")" + ns2,
        PK6 = "(?:" + [cs2 + HP1 + "?", HP1, NJ0, LJ0, NK6].join("|") + ")",
        SK6 = RegExp(qJ0, "g"),
        jK6 = RegExp(HP1, "g"),
        yK6 = RegExp($J0 + "(?=" + $J0 + ")|" + PK6 + ns2, "g"),
        kK6 = RegExp([Mt + "?" + ms2 + "+" + Ps2 + "(?=" + [Os2, Mt, "$"].join("|") + ")", RK6 + "+" + Ss2 + "(?=" + [Os2, Mt + Ts2, "$"].join("|") + ")", Mt + "?" + Ts2 + "+" + Ps2, Mt + "+" + Ss2, us2, TK6].join("|"), "g"),
        _K6 = RegExp("[" + ls2 + zP1 + _s2 + xs2 + hs2 + "]"),
        xK6 = /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
        vK6 = {
            "À": "A",
            "Á": "A",
            "Â": "A",
            "Ã": "A",
            "Ä": "A",
            "Å": "A",
            "à": "a",
            "á": "a",
            "â": "a",
            "ã": "a",
            "ä": "a",
            "å": "a",
            "Ç": "C",
            "ç": "c",
            "Ð": "D",
            "ð": "d",
            "È": "E",
            "É": "E",
            "Ê": "E",
            "Ë": "E",
            "è": "e",
            "é": "e",
            "ê": "e",
            "ë": "e",
            "Ì": "I",
            "Í": "I",
            "Î": "I",
            "Ï": "I",
            "ì": "i",
            "í": "i",
            "î": "i",
            "ï": "i",
            "Ñ": "N",
            "ñ": "n",
            "Ò": "O",
            "Ó": "O",
            "Ô": "O",
            "Õ": "O",
            "Ö": "O",
            "Ø": "O",
            "ò": "o",
            "ó": "o",
            "ô": "o",
            "õ": "o",
            "ö": "o",
            "ø": "o",
            "Ù": "U",
            "Ú": "U",
            "Û": "U",
            "Ü": "U",
            "ù": "u",
            "ú": "u",
            "û": "u",
            "ü": "u",
            "Ý": "Y",
            "ý": "y",
            "ÿ": "y",
            "Æ": "Ae",
            "æ": "ae",
            "Þ": "Th",
            "þ": "th",
            "ß": "ss",
            "Ā": "A",
            "Ă": "A",
            "Ą": "A",
            "ā": "a",
            "ă": "a",
            "ą": "a",
            "Ć": "C",
            "Ĉ": "C",
            "Ċ": "C",
            "Č": "C",
            "ć": "c",
            "ĉ": "c",
            "ċ": "c",
            "č": "c",
            "Ď": "D",
            "Đ": "D",
            "ď": "d",
            "đ": "d",
            "Ē": "E",
            "Ĕ": "E",
            "Ė": "E",
            "Ę": "E",
            "Ě": "E",
            "ē": "e",
            "ĕ": "e",
            "ė": "e",
            "ę": "e",
            "ě": "e",
            "Ĝ": "G",
            "Ğ": "G",
            "Ġ": "G",
            "Ģ": "G",
            "ĝ": "g",
            "ğ": "g",
            "ġ": "g",
            "ģ": "g",
            "Ĥ": "H",
            "Ħ": "H",
            "ĥ": "h",
            "ħ": "h",
            "Ĩ": "I",
            "Ī": "I",
            "Ĭ": "I",
            "Į": "I",
            "İ": "I",
            "ĩ": "i",
            "ī": "i",
            "ĭ": "i",
            "į": "i",
            "ı": "i",
            "Ĵ": "J",
            "ĵ": "j",
            "Ķ": "K",
            "ķ": "k",
            "ĸ": "k",
            "Ĺ": "L",
            "Ļ": "L",
            "Ľ": "L",
            "Ŀ": "L",
            "Ł": "L",
            "ĺ": "l",
            "ļ": "l",
            "ľ": "l",
            "ŀ": "l",
            "ł": "l",
            "Ń": "N",
            "Ņ": "N",
            "Ň": "N",
            "Ŋ": "N",
            "ń": "n",
            "ņ": "n",
            "ň": "n",
            "ŋ": "n",
            "Ō": "O",
            "Ŏ": "O",
            "Ő": "O",
            "ō": "o",
            "ŏ": "o",
            "ő": "o",
            "Ŕ": "R",
            "Ŗ": "R",
            "Ř": "R",
            "ŕ": "r",
            "ŗ": "r",
            "ř": "r",
            "Ś": "S",
            "Ŝ": "S",
            "Ş": "S",
            "Š": "S",
            "ś": "s",
            "ŝ": "s",
            "ş": "s",
            "š": "s",
            "Ţ": "T",
            "Ť": "T",
            "Ŧ": "T",
            "ţ": "t",
            "ť": "t",
            "ŧ": "t",
            "Ũ": "U",
            "Ū": "U",
            "Ŭ": "U",
            "Ů": "U",
            "Ű": "U",
            "Ų": "U",
            "ũ": "u",
            "ū": "u",
            "ŭ": "u",
            "ů": "u",
            "ű": "u",
            "ų": "u",
            "Ŵ": "W",
            "ŵ": "w",
            "Ŷ": "Y",
            "ŷ": "y",
            "Ÿ": "Y",
            "Ź": "Z",
            "Ż": "Z",
            "Ž": "Z",
            "ź": "z",
            "ż": "z",
            "ž": "z",
            "Ĳ": "IJ",
            "ĳ": "ij",
            "Œ": "Oe",
            "œ": "oe",
            "ŉ": "'n",
            "ſ": "ss"
        },
        bK6 = typeof global == "object" && global && global.Object === Object && global,
        fK6 = typeof self == "object" && self && self.Object === Object && self,
        hK6 = bK6 || fK6 || Function("return this")();

    function gK6(A, B, Q, Z) {
        var D = -1,
            G = A ? A.length : 0;
        if (Z && G) Q = A[++D];
        while (++D < G) Q = B(Q, A[D], D, A);
        return Q
    }

    function uK6(A) {
        return A.split("")
    }

    function mK6(A) {
        return A.match(zK6) || []
    }

    function dK6(A) {
        return function(B) {
            return A == null ? void 0 : A[B]
        }
    }
    var cK6 = dK6(vK6);

    function as2(A) {
        return _K6.test(A)
    }

    function lK6(A) {
        return xK6.test(A)
    }

    function pK6(A) {
        return as2(A) ? iK6(A) : uK6(A)
    }

    function iK6(A) {
        return A.match(yK6) || []
    }

    function nK6(A) {
        return A.match(kK6) || []
    }
    var aK6 = Object.prototype,
        sK6 = aK6.toString,
        js2 = hK6.Symbol,
        ys2 = js2 ? js2.prototype : void 0,
        ks2 = ys2 ? ys2.toString : void 0;

    function rK6(A, B, Q) {
        var Z = -1,
            D = A.length;
        if (B < 0) B = -B > D ? 0 : D + B;
        if (Q = Q > D ? D : Q, Q < 0) Q += D;
        D = B > Q ? 0 : Q - B >>> 0, B >>>= 0;
        var G = Array(D);
        while (++Z < D) G[Z] = A[Z + B];
        return G
    }

    function oK6(A) {
        if (typeof A == "string") return A;
        if (QC6(A)) return ks2 ? ks2.call(A) : "";
        var B = A + "";
        return B == "0" && 1 / A == -CK6 ? "-0" : B
    }

    function tK6(A, B, Q) {
        var Z = A.length;
        return Q = Q === void 0 ? Z : Q, !B && Q >= Z ? A : rK6(A, B, Q)
    }

    function eK6(A) {
        return function(B) {
            B = EP1(B);
            var Q = as2(B) ? pK6(B) : void 0,
                Z = Q ? Q[0] : B.charAt(0),
                D = Q ? tK6(Q, 1).join("") : B.slice(1);
            return Z[A]() + D
        }
    }

    function AC6(A) {
        return function(B) {
            return gK6(IC6(GC6(B).replace(SK6, "")), A, "")
        }
    }

    function BC6(A) {
        return !!A && typeof A == "object"
    }

    function QC6(A) {
        return typeof A == "symbol" || BC6(A) && sK6.call(A) == HK6
    }

    function EP1(A) {
        return A == null ? "" : oK6(A)
    }
    var ZC6 = AC6(function(A, B, Q) {
        return B = B.toLowerCase(), A + (Q ? DC6(B) : B)
    });

    function DC6(A) {
        return FC6(EP1(A).toLowerCase())
    }

    function GC6(A) {
        return A = EP1(A), A && A.replace(EK6, cK6).replace(jK6, "")
    }
    var FC6 = eK6("toUpperCase");

    function IC6(A, B, Q) {
        if (A = EP1(A), B = Q ? void 0 : B, B === void 0) return lK6(A) ? nK6(A) : mK6(A);
        return A.match(B) || []
    }
    ss2.exports = ZC6
});