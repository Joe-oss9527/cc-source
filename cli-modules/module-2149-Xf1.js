var Xf1 = E((hV8) => {
    hV8.isValidName = bV8;
    hV8.isValidQName = fV8;
    var jV8 = /^[_:A-Za-z][-.:\w]+$/,
        yV8 = /^([_A-Za-z][-.\w]+|[_A-Za-z][-.\w]+:[_A-Za-z][-.\w]+)$/,
        OF1 = "_A-Za-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�",
        TF1 = "-._A-Za-z0-9·À-ÖØ-öø-˿̀-ͽͿ-῿‌‍‿⁀⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�",
        Td = "[" + OF1 + "][" + TF1 + "]*",
        dL0 = OF1 + ":",
        cL0 = TF1 + ":",
        kV8 = new RegExp("^[" + dL0 + "][" + cL0 + "]*$"),
        _V8 = new RegExp("^(" + Td + "|" + Td + ":" + Td + ")$"),
        jkB = /[\uD800-\uDB7F\uDC00-\uDFFF]/,
        ykB = /[\uD800-\uDB7F\uDC00-\uDFFF]/g,
        kkB = /[\uD800-\uDB7F][\uDC00-\uDFFF]/g;
    OF1 += "\uD800-\uDB7F\uDC00-\uDFFF";
    TF1 += "\uD800-\uDB7F\uDC00-\uDFFF";
    Td = "[" + OF1 + "][" + TF1 + "]*";
    dL0 = OF1 + ":";
    cL0 = TF1 + ":";
    var xV8 = new RegExp("^[" + dL0 + "][" + cL0 + "]*$"),
        vV8 = new RegExp("^(" + Td + "|" + Td + ":" + Td + ")$");

    function bV8(A) {
        if (jV8.test(A)) return !0;
        if (kV8.test(A)) return !0;
        if (!jkB.test(A)) return !1;
        if (!xV8.test(A)) return !1;
        var B = A.match(ykB),
            Q = A.match(kkB);
        return Q !== null && 2 * Q.length === B.length
    }

    function fV8(A) {
        if (yV8.test(A)) return !0;
        if (_V8.test(A)) return !0;
        if (!jkB.test(A)) return !1;
        if (!vV8.test(A)) return !1;
        var B = A.match(ykB),
            Q = A.match(kkB);
        return Q !== null && 2 * Q.length === B.length
    }
});