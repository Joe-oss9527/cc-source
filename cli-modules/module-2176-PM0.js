var PM0 = E((lK8) => {
    var ZxB = P01(),
        uK8 = MM0(),
        mK8 = RD(),
        dK8 = Nf1(),
        cK8 = lK8.elements = {},
        DxB = Object.create(null);
    lK8.createElement = function(A, B, Q) {
        var Z = DxB[B] || TM0;
        return new Z(A, B, Q)
    };

    function OM0(A) {
        return uK8(A, TM0, cK8, DxB)
    }
    var TM0 = OM0({
        superclass: ZxB,
        name: "SVGElement",
        ctor: function A(B, Q, Z) {
            ZxB.call(this, B, Q, mK8.NAMESPACE.SVG, Z)
        },
        props: {
            style: {
                get: function() {
                    if (!this._style) this._style = new dK8(this);
                    return this._style
                }
            }
        }
    });
    OM0({
        name: "SVGSVGElement",
        ctor: function A(B, Q, Z) {
            TM0.call(this, B, Q, Z)
        },
        tag: "svg",
        props: {
            createSVGRect: {
                value: function() {
                    return lK8.createElement(this.ownerDocument, "rect", null)
                }
            }
        }
    });
    OM0({
        tags: ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "linearGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"]
    })
});