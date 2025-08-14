var y6B = E((yn5, j6B) => {
    var rP6 = W1("node:events"),
        qj1 = Zj1(),
        _E = NM(),
        {
            runtimePlatformArch: oP6
        } = fK0(),
        GX = a71(),
        P6B = oP6(),
        rK0 = GX.libvipsVersion(),
        kx = GX.format();
    kx.heif.output.alias = ["avif", "heic"];
    kx.jpeg.output.alias = ["jpe", "jpg"];
    kx.tiff.output.alias = ["tif"];
    kx.jp2k.output.alias = ["j2c", "j2k", "jp2", "jpx"];
    var tP6 = {
            nearest: "nearest",
            bilinear: "bilinear",
            bicubic: "bicubic",
            locallyBoundedBicubic: "lbb",
            nohalo: "nohalo",
            vertexSplitQuadraticBasisSpline: "vsqbs"
        },
        Ce = {
            vips: rK0.semver
        };
    if (!rK0.isGlobal)
        if (!rK0.isWasm) try {
            Ce = W1(`@img/sharp-${P6B}/versions`)
        } catch (A) {
            try {
                Ce = W1(`@img/sharp-libvips-${P6B}/versions`)
            } catch (B) {}
        } else try {
            Ce = (() => {
                throw new Error("Cannot require module " + "@img/sharp-wasm32/versions");
            })()
        } catch (A) {}
    Ce.sharp = vK0().version;
    if (Ce.heif && kx.heif) kx.heif.input.fileSuffix = [".avif"], kx.heif.output.alias = ["avif"];

    function S6B(A) {
        if (_E.bool(A))
            if (A) return GX.cache(50, 20, 100);
            else return GX.cache(0, 0, 0);
        else if (_E.object(A)) return GX.cache(A.memory, A.files, A.items);
        else return GX.cache()
    }
    S6B(!0);

    function eP6(A) {
        return GX.concurrency(_E.integer(A) ? A : null)
    }
    if (qj1.familySync() === qj1.GLIBC && !GX._isUsingJemalloc()) GX.concurrency(1);
    else if (qj1.familySync() === qj1.MUSL && GX.concurrency() === 1024) GX.concurrency(W1("node:os").availableParallelism());
    var AS6 = new rP6.EventEmitter;

    function BS6() {
        return GX.counters()
    }

    function QS6(A) {
        return GX.simd(_E.bool(A) ? A : null)
    }

    function ZS6(A) {
        if (_E.object(A))
            if (Array.isArray(A.operation) && A.operation.every(_E.string)) GX.block(A.operation, !0);
            else throw _E.invalidParameterError("operation", "Array<string>", A.operation);
        else throw _E.invalidParameterError("options", "object", A)
    }

    function DS6(A) {
        if (_E.object(A))
            if (Array.isArray(A.operation) && A.operation.every(_E.string)) GX.block(A.operation, !1);
            else throw _E.invalidParameterError("operation", "Array<string>", A.operation);
        else throw _E.invalidParameterError("options", "object", A)
    }
    j6B.exports = function(A) {
        A.cache = S6B, A.concurrency = eP6, A.counters = BS6, A.simd = QS6, A.format = kx, A.interpolators = tP6, A.versions = Ce, A.queue = AS6, A.block = ZS6, A.unblock = DS6
    }
});