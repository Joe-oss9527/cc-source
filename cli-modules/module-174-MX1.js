var MX1 = E((Jd0) => {
    var {
        _optionalChain: mf
    } = EA();
    Object.defineProperty(Jd0, "__esModule", {
        value: !0
    });
    var dz9 = W1("child_process"),
        Qd0 = W1("fs"),
        sH = W1("os"),
        cz9 = W1("path"),
        Zd0 = W1("util"),
        Dd0 = jQ(),
        Gd0 = Zd0.promisify(Qd0.readFile),
        Fd0 = Zd0.promisify(Qd0.readdir),
        Id0 = "Context",
        lz9 = (A = {}) => {
            let B, Q = {
                app: !0,
                os: !0,
                device: !0,
                culture: !0,
                cloudResource: !0,
                ...A
            };
            async function Z(G) {
                if (B === void 0) B = D();
                let F = iz9(await B);
                return G.contexts = {
                    ...G.contexts,
                    app: {
                        ...F.app,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.app])
                    },
                    os: {
                        ...F.os,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.os])
                    },
                    device: {
                        ...F.device,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.device])
                    },
                    culture: {
                        ...F.culture,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.culture])
                    },
                    cloud_resource: {
                        ...F.cloud_resource,
                        ...mf([G, "access", (I) => I.contexts, "optionalAccess", (I) => I.cloud_resource])
                    }
                }, G
            }
            async function D() {
                let G = {};
                if (Q.os) G.os = await nz9();
                if (Q.app) G.app = sz9();
                if (Q.device) G.device = Wd0(Q.device);
                if (Q.culture) {
                    let F = az9();
                    if (F) G.culture = F
                }
                if (Q.cloudResource) G.cloud_resource = BE9();
                return G
            }
            return {
                name: Id0,
                setupOnce() {},
                processEvent(G) {
                    return Z(G)
                }
            }
        },
        Yd0 = Dd0.defineIntegration(lz9),
        pz9 = Dd0.convertIntegrationFnToClass(Id0, Yd0);

    function iz9(A) {
        if (mf([A, "optionalAccess", (B) => B.app, "optionalAccess", (B) => B.app_memory])) A.app.app_memory = process.memoryUsage().rss;
        if (mf([A, "optionalAccess", (B) => B.device, "optionalAccess", (B) => B.free_memory])) A.device.free_memory = sH.freemem();
        return A
    }
    async function nz9() {
        let A = sH.platform();
        switch (A) {
            case "darwin":
                return ez9();
            case "linux":
                return AE9();
            default:
                return {
                    name: rz9[A] || A, version: sH.release()
                }
        }
    }

    function az9() {
        try {
            if (typeof process.versions.icu !== "string") return;
            let A = new Date(900000000);
            if (new Intl.DateTimeFormat("es", {
                    month: "long"
                }).format(A) === "enero") {
                let Q = Intl.DateTimeFormat().resolvedOptions();
                return {
                    locale: Q.locale,
                    timezone: Q.timeZone
                }
            }
        } catch (A) {}
        return
    }

    function sz9() {
        let A = process.memoryUsage().rss;
        return {
            app_start_time: new Date(Date.now() - process.uptime() * 1000).toISOString(),
            app_memory: A
        }
    }

    function Wd0(A) {
        let B = {},
            Q;
        try {
            Q = sH.uptime && sH.uptime()
        } catch (Z) {}
        if (typeof Q === "number") B.boot_time = new Date(Date.now() - Q * 1000).toISOString();
        if (B.arch = sH.arch(), A === !0 || A.memory) B.memory_size = sH.totalmem(), B.free_memory = sH.freemem();
        if (A === !0 || A.cpu) {
            let Z = sH.cpus();
            if (Z && Z.length) {
                let D = Z[0];
                B.processor_count = Z.length, B.cpu_description = D.model, B.processor_frequency = D.speed
            }
        }
        return B
    }
    var rz9 = {
            aix: "IBM AIX",
            freebsd: "FreeBSD",
            openbsd: "OpenBSD",
            sunos: "SunOS",
            win32: "Windows"
        },
        oz9 = [{
            name: "fedora-release",
            distros: ["Fedora"]
        }, {
            name: "redhat-release",
            distros: ["Red Hat Linux", "Centos"]
        }, {
            name: "redhat_version",
            distros: ["Red Hat Linux"]
        }, {
            name: "SuSE-release",
            distros: ["SUSE Linux"]
        }, {
            name: "lsb-release",
            distros: ["Ubuntu Linux", "Arch Linux"]
        }, {
            name: "debian_version",
            distros: ["Debian"]
        }, {
            name: "debian_release",
            distros: ["Debian"]
        }, {
            name: "arch-release",
            distros: ["Arch Linux"]
        }, {
            name: "gentoo-release",
            distros: ["Gentoo Linux"]
        }, {
            name: "novell-release",
            distros: ["SUSE Linux"]
        }, {
            name: "alpine-release",
            distros: ["Alpine Linux"]
        }],
        tz9 = {
            alpine: (A) => A,
            arch: (A) => IN(/distrib_release=(.*)/, A),
            centos: (A) => IN(/release ([^ ]+)/, A),
            debian: (A) => A,
            fedora: (A) => IN(/release (..)/, A),
            mint: (A) => IN(/distrib_release=(.*)/, A),
            red: (A) => IN(/release ([^ ]+)/, A),
            suse: (A) => IN(/VERSION = (.*)\n/, A),
            ubuntu: (A) => IN(/distrib_release=(.*)/, A)
        };

    function IN(A, B) {
        let Q = A.exec(B);
        return Q ? Q[1] : void 0
    }
    async function ez9() {
        let A = {
            kernel_version: sH.release(),
            name: "Mac OS X",
            version: `10.${Number(sH.release().split(".")[0])-4}`
        };
        try {
            let B = await new Promise((Q, Z) => {
                dz9.execFile("/usr/bin/sw_vers", (D, G) => {
                    if (D) {
                        Z(D);
                        return
                    }
                    Q(G)
                })
            });
            A.name = IN(/^ProductName:\s+(.*)$/m, B), A.version = IN(/^ProductVersion:\s+(.*)$/m, B), A.build = IN(/^BuildVersion:\s+(.*)$/m, B)
        } catch (B) {}
        return A
    }

    function Bd0(A) {
        return A.split(" ")[0].toLowerCase()
    }
    async function AE9() {
        let A = {
            kernel_version: sH.release(),
            name: "Linux"
        };
        try {
            let B = await Fd0("/etc"),
                Q = oz9.find((I) => B.includes(I.name));
            if (!Q) return A;
            let Z = cz9.join("/etc", Q.name),
                D = (await Gd0(Z, {
                    encoding: "utf-8"
                })).toLowerCase(),
                {
                    distros: G
                } = Q;
            A.name = G.find((I) => D.indexOf(Bd0(I)) >= 0) || G[0];
            let F = Bd0(A.name);
            A.version = tz9[F](D)
        } catch (B) {}
        return A
    }

    function BE9() {
        if (process.env.VERCEL) return {
            "cloud.provider": "vercel",
            "cloud.region": process.env.VERCEL_REGION
        };
        else if (process.env.AWS_REGION) return {
            "cloud.provider": "aws",
            "cloud.region": process.env.AWS_REGION,
            "cloud.platform": process.env.AWS_EXECUTION_ENV
        };
        else if (process.env.GCP_PROJECT) return {
            "cloud.provider": "gcp"
        };
        else if (process.env.ALIYUN_REGION_ID) return {
            "cloud.provider": "alibaba_cloud",
            "cloud.region": process.env.ALIYUN_REGION_ID
        };
        else if (process.env.WEBSITE_SITE_NAME && process.env.REGION_NAME) return {
            "cloud.provider": "azure",
            "cloud.region": process.env.REGION_NAME
        };
        else if (process.env.IBM_CLOUD_REGION) return {
            "cloud.provider": "ibm_cloud",
            "cloud.region": process.env.IBM_CLOUD_REGION
        };
        else if (process.env.TENCENTCLOUD_REGION) return {
            "cloud.provider": "tencent_cloud",
            "cloud.region": process.env.TENCENTCLOUD_REGION,
            "cloud.account.id": process.env.TENCENTCLOUD_APPID,
            "cloud.availability_zone": process.env.TENCENTCLOUD_ZONE
        };
        else if (process.env.NETLIFY) return {
            "cloud.provider": "netlify"
        };
        else if (process.env.FLY_REGION) return {
            "cloud.provider": "fly.io",
            "cloud.region": process.env.FLY_REGION
        };
        else if (process.env.DYNO) return {
            "cloud.provider": "heroku"
        };
        else return
    }
    Jd0.Context = pz9;
    Jd0.getDeviceContext = Wd0;
    Jd0.nodeContextIntegration = Yd0;
    Jd0.readDirAsync = Fd0;
    Jd0.readFileAsync = Gd0
});