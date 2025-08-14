var Fd1 = E(($_0) => {
    Object.defineProperty($_0, "__esModule", {
        value: !0
    });
    var d19 = lH(),
        c19 = _W(),
        ql = c19.getGlobalObject(),
        l19 = 80;

    function p19(A, B = {}) {
        if (!A) return "<unknown>";
        try {
            let Q = A,
                Z = 5,
                D = [],
                G = 0,
                F = 0,
                I = " > ",
                Y = I.length,
                W, J = Array.isArray(B) ? B : B.keyAttrs,
                X = !Array.isArray(B) && B.maxStringLength || l19;
            while (Q && G++ < Z) {
                if (W = i19(Q, J), W === "html" || G > 1 && F + D.length * Y + W.length >= X) break;
                D.push(W), F += W.length, Q = Q.parentNode
            }
            return D.reverse().join(I)
        } catch (Q) {
            return "<unknown>"
        }
    }

    function i19(A, B) {
        let Q = A,
            Z = [],
            D, G, F, I, Y;
        if (!Q || !Q.tagName) return "";
        if (ql.HTMLElement) {
            if (Q instanceof HTMLElement && Q.dataset && Q.dataset.sentryComponent) return Q.dataset.sentryComponent
        }
        Z.push(Q.tagName.toLowerCase());
        let W = B && B.length ? B.filter((X) => Q.getAttribute(X)).map((X) => [X, Q.getAttribute(X)]) : null;
        if (W && W.length) W.forEach((X) => {
            Z.push(`[${X[0]}="${X[1]}"]`)
        });
        else {
            if (Q.id) Z.push(`#${Q.id}`);
            if (D = Q.className, D && d19.isString(D)) {
                G = D.split(/\s+/);
                for (Y = 0; Y < G.length; Y++) Z.push(`.${G[Y]}`)
            }
        }
        let J = ["aria-label", "type", "name", "title", "alt"];
        for (Y = 0; Y < J.length; Y++)
            if (F = J[Y], I = Q.getAttribute(F), I) Z.push(`[${F}="${I}"]`);
        return Z.join("")
    }

    function n19() {
        try {
            return ql.document.location.href
        } catch (A) {
            return ""
        }
    }

    function a19(A) {
        if (ql.document && ql.document.querySelector) return ql.document.querySelector(A);
        return null
    }

    function s19(A) {
        if (!ql.HTMLElement) return null;
        let B = A,
            Q = 5;
        for (let Z = 0; Z < Q; Z++) {
            if (!B) return null;
            if (B instanceof HTMLElement && B.dataset.sentryComponent) return B.dataset.sentryComponent;
            B = B.parentNode
        }
        return null
    }
    $_0.getComponentName = s19;
    $_0.getDomElement = a19;
    $_0.getLocationHref = n19;
    $_0.htmlTreeAsString = p19
});