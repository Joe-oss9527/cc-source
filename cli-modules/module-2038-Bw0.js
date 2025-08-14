var Bw0 = E((rUB) => {
    Object.defineProperty(rUB, "__esModule", {
        value: !0
    });
    rUB.GCE_LINUX_BIOS_PATHS = void 0;
    rUB.isGoogleCloudServerless = iUB;
    rUB.isGoogleComputeEngineLinux = nUB;
    rUB.isGoogleComputeEngineMACAddress = aUB;
    rUB.isGoogleComputeEngine = sUB;
    rUB.detectGCPResidency = $A8;
    var lUB = W1("fs"),
        pUB = W1("os");
    rUB.GCE_LINUX_BIOS_PATHS = {
        BIOS_DATE: "/sys/class/dmi/id/bios_date",
        BIOS_VENDOR: "/sys/class/dmi/id/bios_vendor"
    };
    var wA8 = /^42:01/;

    function iUB() {
        return !!(process.env.CLOUD_RUN_JOB || process.env.FUNCTION_NAME || process.env.K_SERVICE)
    }

    function nUB() {
        if (pUB.platform() !== "linux") return !1;
        try {
            lUB.statSync(rUB.GCE_LINUX_BIOS_PATHS.BIOS_DATE);
            let A = lUB.readFileSync(rUB.GCE_LINUX_BIOS_PATHS.BIOS_VENDOR, "utf8");
            return /Google/.test(A)
        } catch (A) {
            return !1
        }
    }

    function aUB() {
        let A = pUB.networkInterfaces();
        for (let B of Object.values(A)) {
            if (!B) continue;
            for (let {
                    mac: Q
                }
                of B)
                if (wA8.test(Q)) return !0
        }
        return !1
    }

    function sUB() {
        return nUB() || aUB()
    }

    function $A8() {
        return iUB() || sUB()
    }
});