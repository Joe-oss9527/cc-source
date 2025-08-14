var K6B = E((On5, V6B) => {
    var V3 = NM(),
        aK0 = {
            clear: "clear",
            source: "source",
            over: "over",
            in: "in",
            out: "out",
            atop: "atop",
            dest: "dest",
            "dest-over": "dest-over",
            "dest-in": "dest-in",
            "dest-out": "dest-out",
            "dest-atop": "dest-atop",
            xor: "xor",
            add: "add",
            saturate: "saturate",
            multiply: "multiply",
            screen: "screen",
            overlay: "overlay",
            darken: "darken",
            lighten: "lighten",
            "colour-dodge": "colour-dodge",
            "color-dodge": "colour-dodge",
            "colour-burn": "colour-burn",
            "color-burn": "colour-burn",
            "hard-light": "hard-light",
            "soft-light": "soft-light",
            difference: "difference",
            exclusion: "exclusion"
        };

    function uT6(A) {
        if (!Array.isArray(A)) throw V3.invalidParameterError("images to composite", "array", A);
        return this.options.composite = A.map((B) => {
            if (!V3.object(B)) throw V3.invalidParameterError("image to composite", "object", B);
            let Q = this._inputOptionsFromObject(B),
                Z = {
                    input: this._createInputDescriptor(B.input, Q, {
                        allowStream: !1
                    }),
                    blend: "over",
                    tile: !1,
                    left: 0,
                    top: 0,
                    hasOffset: !1,
                    gravity: 0,
                    premultiplied: !1
                };
            if (V3.defined(B.blend))
                if (V3.string(aK0[B.blend])) Z.blend = aK0[B.blend];
                else throw V3.invalidParameterError("blend", "valid blend name", B.blend);
            if (V3.defined(B.tile))
                if (V3.bool(B.tile)) Z.tile = B.tile;
                else throw V3.invalidParameterError("tile", "boolean", B.tile);
            if (V3.defined(B.left))
                if (V3.integer(B.left)) Z.left = B.left;
                else throw V3.invalidParameterError("left", "integer", B.left);
            if (V3.defined(B.top))
                if (V3.integer(B.top)) Z.top = B.top;
                else throw V3.invalidParameterError("top", "integer", B.top);
            if (V3.defined(B.top) !== V3.defined(B.left)) throw new Error("Expected both left and top to be set");
            else Z.hasOffset = V3.integer(B.top) && V3.integer(B.left);
            if (V3.defined(B.gravity))
                if (V3.integer(B.gravity) && V3.inRange(B.gravity, 0, 8)) Z.gravity = B.gravity;
                else if (V3.string(B.gravity) && V3.integer(this.constructor.gravity[B.gravity])) Z.gravity = this.constructor.gravity[B.gravity];
            else throw V3.invalidParameterError("gravity", "valid gravity", B.gravity);
            if (V3.defined(B.premultiplied))
                if (V3.bool(B.premultiplied)) Z.premultiplied = B.premultiplied;
                else throw V3.invalidParameterError("premultiplied", "boolean", B.premultiplied);
            return Z
        }), this
    }
    V6B.exports = function(A) {
        A.prototype.composite = uT6, A.blend = aK0
    }
});