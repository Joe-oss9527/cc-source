var X6B = E((Rn5, J6B) => {
    var O9 = NM(),
        I6B = {
            center: 0,
            centre: 0,
            north: 1,
            east: 2,
            south: 3,
            west: 4,
            northeast: 5,
            southeast: 6,
            southwest: 7,
            northwest: 8
        },
        Y6B = {
            top: 1,
            right: 2,
            bottom: 3,
            left: 4,
            "right top": 5,
            "right bottom": 6,
            "left bottom": 7,
            "left top": 8
        },
        F6B = {
            background: "background",
            copy: "copy",
            repeat: "repeat",
            mirror: "mirror"
        },
        W6B = {
            entropy: 16,
            attention: 17
        },
        iK0 = {
            nearest: "nearest",
            linear: "linear",
            cubic: "cubic",
            mitchell: "mitchell",
            lanczos2: "lanczos2",
            lanczos3: "lanczos3"
        },
        xT6 = {
            contain: "contain",
            cover: "cover",
            fill: "fill",
            inside: "inside",
            outside: "outside"
        },
        vT6 = {
            contain: "embed",
            cover: "crop",
            fill: "ignore_aspect",
            inside: "max",
            outside: "min"
        };

    function nK0(A) {
        return A.angle % 360 !== 0 || A.useExifOrientation === !0 || A.rotationAngle !== 0
    }

    function $j1(A) {
        return A.width !== -1 || A.height !== -1
    }

    function bT6(A, B, Q) {
        if ($j1(this.options)) this.options.debuglog("ignoring previous resize options");
        if (this.options.widthPost !== -1) this.options.debuglog("operation order will be: extract, resize, extract");
        if (O9.defined(A))
            if (O9.object(A) && !O9.defined(Q)) Q = A;
            else if (O9.integer(A) && A > 0) this.options.width = A;
        else throw O9.invalidParameterError("width", "positive integer", A);
        else this.options.width = -1;
        if (O9.defined(B))
            if (O9.integer(B) && B > 0) this.options.height = B;
            else throw O9.invalidParameterError("height", "positive integer", B);
        else this.options.height = -1;
        if (O9.object(Q)) {
            if (O9.defined(Q.width))
                if (O9.integer(Q.width) && Q.width > 0) this.options.width = Q.width;
                else throw O9.invalidParameterError("width", "positive integer", Q.width);
            if (O9.defined(Q.height))
                if (O9.integer(Q.height) && Q.height > 0) this.options.height = Q.height;
                else throw O9.invalidParameterError("height", "positive integer", Q.height);
            if (O9.defined(Q.fit)) {
                let Z = vT6[Q.fit];
                if (O9.string(Z)) this.options.canvas = Z;
                else throw O9.invalidParameterError("fit", "valid fit", Q.fit)
            }
            if (O9.defined(Q.position)) {
                let Z = O9.integer(Q.position) ? Q.position : W6B[Q.position] || Y6B[Q.position] || I6B[Q.position];
                if (O9.integer(Z) && (O9.inRange(Z, 0, 8) || O9.inRange(Z, 16, 17))) this.options.position = Z;
                else throw O9.invalidParameterError("position", "valid position/gravity/strategy", Q.position)
            }
            if (this._setBackgroundColourOption("resizeBackground", Q.background), O9.defined(Q.kernel))
                if (O9.string(iK0[Q.kernel])) this.options.kernel = iK0[Q.kernel];
                else throw O9.invalidParameterError("kernel", "valid kernel name", Q.kernel);
            if (O9.defined(Q.withoutEnlargement)) this._setBooleanOption("withoutEnlargement", Q.withoutEnlargement);
            if (O9.defined(Q.withoutReduction)) this._setBooleanOption("withoutReduction", Q.withoutReduction);
            if (O9.defined(Q.fastShrinkOnLoad)) this._setBooleanOption("fastShrinkOnLoad", Q.fastShrinkOnLoad)
        }
        if (nK0(this.options) && $j1(this.options)) this.options.rotateBeforePreExtract = !0;
        return this
    }

    function fT6(A) {
        if (O9.integer(A) && A > 0) this.options.extendTop = A, this.options.extendBottom = A, this.options.extendLeft = A, this.options.extendRight = A;
        else if (O9.object(A)) {
            if (O9.defined(A.top))
                if (O9.integer(A.top) && A.top >= 0) this.options.extendTop = A.top;
                else throw O9.invalidParameterError("top", "positive integer", A.top);
            if (O9.defined(A.bottom))
                if (O9.integer(A.bottom) && A.bottom >= 0) this.options.extendBottom = A.bottom;
                else throw O9.invalidParameterError("bottom", "positive integer", A.bottom);
            if (O9.defined(A.left))
                if (O9.integer(A.left) && A.left >= 0) this.options.extendLeft = A.left;
                else throw O9.invalidParameterError("left", "positive integer", A.left);
            if (O9.defined(A.right))
                if (O9.integer(A.right) && A.right >= 0) this.options.extendRight = A.right;
                else throw O9.invalidParameterError("right", "positive integer", A.right);
            if (this._setBackgroundColourOption("extendBackground", A.background), O9.defined(A.extendWith))
                if (O9.string(F6B[A.extendWith])) this.options.extendWith = F6B[A.extendWith];
                else throw O9.invalidParameterError("extendWith", "one of: background, copy, repeat, mirror", A.extendWith)
        } else throw O9.invalidParameterError("extend", "integer or object", A);
        return this
    }

    function hT6(A) {
        let B = $j1(this.options) || this.options.widthPre !== -1 ? "Post" : "Pre";
        if (this.options[`width${B}`] !== -1) this.options.debuglog("ignoring previous extract options");
        if (["left", "top", "width", "height"].forEach(function(Q) {
                let Z = A[Q];
                if (O9.integer(Z) && Z >= 0) this.options[Q + (Q === "left" || Q === "top" ? "Offset" : "") + B] = Z;
                else throw O9.invalidParameterError(Q, "integer", Z)
            }, this), nK0(this.options) && !$j1(this.options)) {
            if (this.options.widthPre === -1 || this.options.widthPost === -1) this.options.rotateBeforePreExtract = !0
        }
        return this
    }

    function gT6(A) {
        if (this.options.trimThreshold = 10, O9.defined(A))
            if (O9.object(A)) {
                if (O9.defined(A.background)) this._setBackgroundColourOption("trimBackground", A.background);
                if (O9.defined(A.threshold))
                    if (O9.number(A.threshold) && A.threshold >= 0) this.options.trimThreshold = A.threshold;
                    else throw O9.invalidParameterError("threshold", "positive number", A.threshold);
                if (O9.defined(A.lineArt)) this._setBooleanOption("trimLineArt", A.lineArt)
            } else throw O9.invalidParameterError("trim", "object", A);
        if (nK0(this.options)) this.options.rotateBeforePreExtract = !0;
        return this
    }
    J6B.exports = function(A) {
        Object.assign(A.prototype, {
            resize: bT6,
            extend: fT6,
            extract: hT6,
            trim: gT6
        }), A.gravity = I6B, A.strategy = W6B, A.kernel = iK0, A.fit = xT6, A.position = Y6B
    }
});