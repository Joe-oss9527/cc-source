var eRB = E((i58) => {
    var yq0 = UG1(),
        kq0 = Pv(),
        u9 = kq0.TAG_NAMES,
        QW = kq0.NAMESPACES,
        xv1 = kq0.ATTRS,
        tRB = {
            TEXT_HTML: "text/html",
            APPLICATION_XML: "application/xhtml+xml"
        },
        u58 = {
            attributename: "attributeName",
            attributetype: "attributeType",
            basefrequency: "baseFrequency",
            baseprofile: "baseProfile",
            calcmode: "calcMode",
            clippathunits: "clipPathUnits",
            diffuseconstant: "diffuseConstant",
            edgemode: "edgeMode",
            filterunits: "filterUnits",
            glyphref: "glyphRef",
            gradienttransform: "gradientTransform",
            gradientunits: "gradientUnits",
            kernelmatrix: "kernelMatrix",
            kernelunitlength: "kernelUnitLength",
            keypoints: "keyPoints",
            keysplines: "keySplines",
            keytimes: "keyTimes",
            lengthadjust: "lengthAdjust",
            limitingconeangle: "limitingConeAngle",
            markerheight: "markerHeight",
            markerunits: "markerUnits",
            markerwidth: "markerWidth",
            maskcontentunits: "maskContentUnits",
            maskunits: "maskUnits",
            numoctaves: "numOctaves",
            pathlength: "pathLength",
            patterncontentunits: "patternContentUnits",
            patterntransform: "patternTransform",
            patternunits: "patternUnits",
            pointsatx: "pointsAtX",
            pointsaty: "pointsAtY",
            pointsatz: "pointsAtZ",
            preservealpha: "preserveAlpha",
            preserveaspectratio: "preserveAspectRatio",
            primitiveunits: "primitiveUnits",
            refx: "refX",
            refy: "refY",
            repeatcount: "repeatCount",
            repeatdur: "repeatDur",
            requiredextensions: "requiredExtensions",
            requiredfeatures: "requiredFeatures",
            specularconstant: "specularConstant",
            specularexponent: "specularExponent",
            spreadmethod: "spreadMethod",
            startoffset: "startOffset",
            stddeviation: "stdDeviation",
            stitchtiles: "stitchTiles",
            surfacescale: "surfaceScale",
            systemlanguage: "systemLanguage",
            tablevalues: "tableValues",
            targetx: "targetX",
            targety: "targetY",
            textlength: "textLength",
            viewbox: "viewBox",
            viewtarget: "viewTarget",
            xchannelselector: "xChannelSelector",
            ychannelselector: "yChannelSelector",
            zoomandpan: "zoomAndPan"
        },
        m58 = {
            "xlink:actuate": {
                prefix: "xlink",
                name: "actuate",
                namespace: QW.XLINK
            },
            "xlink:arcrole": {
                prefix: "xlink",
                name: "arcrole",
                namespace: QW.XLINK
            },
            "xlink:href": {
                prefix: "xlink",
                name: "href",
                namespace: QW.XLINK
            },
            "xlink:role": {
                prefix: "xlink",
                name: "role",
                namespace: QW.XLINK
            },
            "xlink:show": {
                prefix: "xlink",
                name: "show",
                namespace: QW.XLINK
            },
            "xlink:title": {
                prefix: "xlink",
                name: "title",
                namespace: QW.XLINK
            },
            "xlink:type": {
                prefix: "xlink",
                name: "type",
                namespace: QW.XLINK
            },
            "xml:base": {
                prefix: "xml",
                name: "base",
                namespace: QW.XML
            },
            "xml:lang": {
                prefix: "xml",
                name: "lang",
                namespace: QW.XML
            },
            "xml:space": {
                prefix: "xml",
                name: "space",
                namespace: QW.XML
            },
            xmlns: {
                prefix: "",
                name: "xmlns",
                namespace: QW.XMLNS
            },
            "xmlns:xlink": {
                prefix: "xmlns",
                name: "xlink",
                namespace: QW.XMLNS
            }
        },
        d58 = i58.SVG_TAG_NAMES_ADJUSTMENT_MAP = {
            altglyph: "altGlyph",
            altglyphdef: "altGlyphDef",
            altglyphitem: "altGlyphItem",
            animatecolor: "animateColor",
            animatemotion: "animateMotion",
            animatetransform: "animateTransform",
            clippath: "clipPath",
            feblend: "feBlend",
            fecolormatrix: "feColorMatrix",
            fecomponenttransfer: "feComponentTransfer",
            fecomposite: "feComposite",
            feconvolvematrix: "feConvolveMatrix",
            fediffuselighting: "feDiffuseLighting",
            fedisplacementmap: "feDisplacementMap",
            fedistantlight: "feDistantLight",
            feflood: "feFlood",
            fefunca: "feFuncA",
            fefuncb: "feFuncB",
            fefuncg: "feFuncG",
            fefuncr: "feFuncR",
            fegaussianblur: "feGaussianBlur",
            feimage: "feImage",
            femerge: "feMerge",
            femergenode: "feMergeNode",
            femorphology: "feMorphology",
            feoffset: "feOffset",
            fepointlight: "fePointLight",
            fespecularlighting: "feSpecularLighting",
            fespotlight: "feSpotLight",
            fetile: "feTile",
            feturbulence: "feTurbulence",
            foreignobject: "foreignObject",
            glyphref: "glyphRef",
            lineargradient: "linearGradient",
            radialgradient: "radialGradient",
            textpath: "textPath"
        },
        c58 = {
            [u9.B]: !0,
            [u9.BIG]: !0,
            [u9.BLOCKQUOTE]: !0,
            [u9.BODY]: !0,
            [u9.BR]: !0,
            [u9.CENTER]: !0,
            [u9.CODE]: !0,
            [u9.DD]: !0,
            [u9.DIV]: !0,
            [u9.DL]: !0,
            [u9.DT]: !0,
            [u9.EM]: !0,
            [u9.EMBED]: !0,
            [u9.H1]: !0,
            [u9.H2]: !0,
            [u9.H3]: !0,
            [u9.H4]: !0,
            [u9.H5]: !0,
            [u9.H6]: !0,
            [u9.HEAD]: !0,
            [u9.HR]: !0,
            [u9.I]: !0,
            [u9.IMG]: !0,
            [u9.LI]: !0,
            [u9.LISTING]: !0,
            [u9.MENU]: !0,
            [u9.META]: !0,
            [u9.NOBR]: !0,
            [u9.OL]: !0,
            [u9.P]: !0,
            [u9.PRE]: !0,
            [u9.RUBY]: !0,
            [u9.S]: !0,
            [u9.SMALL]: !0,
            [u9.SPAN]: !0,
            [u9.STRONG]: !0,
            [u9.STRIKE]: !0,
            [u9.SUB]: !0,
            [u9.SUP]: !0,
            [u9.TABLE]: !0,
            [u9.TT]: !0,
            [u9.U]: !0,
            [u9.UL]: !0,
            [u9.VAR]: !0
        };
    i58.causesExit = function(A) {
        let B = A.tagName;
        return B === u9.FONT && (yq0.getTokenAttr(A, xv1.COLOR) !== null || yq0.getTokenAttr(A, xv1.SIZE) !== null || yq0.getTokenAttr(A, xv1.FACE) !== null) ? !0 : c58[B]
    };
    i58.adjustTokenMathMLAttrs = function(A) {
        for (let B = 0; B < A.attrs.length; B++)
            if (A.attrs[B].name === "definitionurl") {
                A.attrs[B].name = "definitionURL";
                break
            }
    };
    i58.adjustTokenSVGAttrs = function(A) {
        for (let B = 0; B < A.attrs.length; B++) {
            let Q = u58[A.attrs[B].name];
            if (Q) A.attrs[B].name = Q
        }
    };
    i58.adjustTokenXMLAttrs = function(A) {
        for (let B = 0; B < A.attrs.length; B++) {
            let Q = m58[A.attrs[B].name];
            if (Q) A.attrs[B].prefix = Q.prefix, A.attrs[B].name = Q.name, A.attrs[B].namespace = Q.namespace
        }
    };
    i58.adjustTokenSVGTagName = function(A) {
        let B = d58[A.tagName];
        if (B) A.tagName = B
    };

    function l58(A, B) {
        return B === QW.MATHML && (A === u9.MI || A === u9.MO || A === u9.MN || A === u9.MS || A === u9.MTEXT)
    }

    function p58(A, B, Q) {
        if (B === QW.MATHML && A === u9.ANNOTATION_XML) {
            for (let Z = 0; Z < Q.length; Z++)
                if (Q[Z].name === xv1.ENCODING) {
                    let D = Q[Z].value.toLowerCase();
                    return D === tRB.TEXT_HTML || D === tRB.APPLICATION_XML
                }
        }
        return B === QW.SVG && (A === u9.FOREIGN_OBJECT || A === u9.DESC || A === u9.TITLE)
    }
    i58.isIntegrationPoint = function(A, B, Q, Z) {
        if ((!Z || Z === QW.HTML) && p58(A, B, Q)) return !0;
        if ((!Z || Z === QW.MATHML) && l58(A, B)) return !0;
        return !1
    }
});