var w6B = E((Pn5, U6B) => {
    var YP6 = wj1(),
        fP = NM(),
        E6B = {
            multiband: "multiband",
            "b-w": "b-w",
            bw: "b-w",
            cmyk: "cmyk",
            srgb: "srgb"
        };

    function WP6(A) {
        return this._setBackgroundColourOption("tint", A), this
    }

    function JP6(A) {
        return this.options.greyscale = fP.bool(A) ? A : !0, this
    }

    function XP6(A) {
        return this.greyscale(A)
    }

    function VP6(A) {
        if (!fP.string(A)) throw fP.invalidParameterError("colourspace", "string", A);
        return this.options.colourspacePipeline = A, this
    }

    function KP6(A) {
        return this.pipelineColourspace(A)
    }

    function CP6(A) {
        if (!fP.string(A)) throw fP.invalidParameterError("colourspace", "string", A);
        return this.options.colourspace = A, this
    }

    function HP6(A) {
        return this.toColourspace(A)
    }

    function zP6(A, B) {
        if (fP.defined(B))
            if (fP.object(B) || fP.string(B)) {
                let Q = YP6(B);
                this.options[A] = [Q.red(), Q.green(), Q.blue(), Math.round(Q.alpha() * 255)]
            } else throw fP.invalidParameterError("background", "object or string", B)
    }
    U6B.exports = function(A) {
        Object.assign(A.prototype, {
            tint: WP6,
            greyscale: JP6,
            grayscale: XP6,
            pipelineColourspace: VP6,
            pipelineColorspace: KP6,
            toColourspace: CP6,
            toColorspace: HP6,
            _setBackgroundColourOption: zP6
        }), A.colourspace = E6B, A.colorspace = E6B
    }
});