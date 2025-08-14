var gH2 = E((fH2) => {
    Object.defineProperty(fH2, "__esModule", {
        value: !0
    });
    fH2.ruleSet = void 0;
    var TH2 = "required",
        N4 = "type",
        o8 = "fn",
        t8 = "argv",
        P_ = "ref",
        zH2 = !1,
        YD0 = !0,
        T_ = "booleanEquals",
        aY = "stringEquals",
        PH2 = "sigv4",
        SH2 = "sts",
        jH2 = "us-east-1",
        LZ = "endpoint",
        EH2 = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        hL = "tree",
        Zo = "error",
        JD0 = "getAttr",
        UH2 = {
            [TH2]: !1,
            [N4]: "String"
        },
        WD0 = {
            [TH2]: !0,
            default: !1,
            [N4]: "Boolean"
        },
        yH2 = {
            [P_]: "Endpoint"
        },
        wH2 = {
            [o8]: "isSet",
            [t8]: [{
                [P_]: "Region"
            }]
        },
        sY = {
            [P_]: "Region"
        },
        $H2 = {
            [o8]: "aws.partition",
            [t8]: [sY],
            assign: "PartitionResult"
        },
        kH2 = {
            [P_]: "UseFIPS"
        },
        _H2 = {
            [P_]: "UseDualStack"
        },
        BJ = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: PH2,
                    signingName: SH2,
                    signingRegion: jH2
                }]
            },
            headers: {}
        },
        PC = {},
        qH2 = {
            conditions: [{
                [o8]: aY,
                [t8]: [sY, "aws-global"]
            }],
            [LZ]: BJ,
            [N4]: LZ
        },
        xH2 = {
            [o8]: T_,
            [t8]: [kH2, !0]
        },
        vH2 = {
            [o8]: T_,
            [t8]: [_H2, !0]
        },
        NH2 = {
            [o8]: JD0,
            [t8]: [{
                [P_]: "PartitionResult"
            }, "supportsFIPS"]
        },
        bH2 = {
            [P_]: "PartitionResult"
        },
        LH2 = {
            [o8]: T_,
            [t8]: [!0, {
                [o8]: JD0,
                [t8]: [bH2, "supportsDualStack"]
            }]
        },
        MH2 = [{
            [o8]: "isSet",
            [t8]: [yH2]
        }],
        RH2 = [xH2],
        OH2 = [vH2],
        oh4 = {
            version: "1.0",
            parameters: {
                Region: UH2,
                UseDualStack: WD0,
                UseFIPS: WD0,
                Endpoint: UH2,
                UseGlobalEndpoint: WD0
            },
            rules: [{
                conditions: [{
                    [o8]: T_,
                    [t8]: [{
                        [P_]: "UseGlobalEndpoint"
                    }, YD0]
                }, {
                    [o8]: "not",
                    [t8]: MH2
                }, wH2, $H2, {
                    [o8]: T_,
                    [t8]: [kH2, zH2]
                }, {
                    [o8]: T_,
                    [t8]: [_H2, zH2]
                }],
                rules: [{
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "ap-northeast-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "ap-south-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "ap-southeast-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "ap-southeast-2"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, qH2, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "ca-central-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "eu-central-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "eu-north-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "eu-west-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "eu-west-2"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "eu-west-3"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "sa-east-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, jH2]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "us-east-2"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "us-west-1"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    conditions: [{
                        [o8]: aY,
                        [t8]: [sY, "us-west-2"]
                    }],
                    endpoint: BJ,
                    [N4]: LZ
                }, {
                    endpoint: {
                        url: EH2,
                        properties: {
                            authSchemes: [{
                                name: PH2,
                                signingName: SH2,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: PC
                    },
                    [N4]: LZ
                }],
                [N4]: hL
            }, {
                conditions: MH2,
                rules: [{
                    conditions: RH2,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [N4]: Zo
                }, {
                    conditions: OH2,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [N4]: Zo
                }, {
                    endpoint: {
                        url: yH2,
                        properties: PC,
                        headers: PC
                    },
                    [N4]: LZ
                }],
                [N4]: hL
            }, {
                conditions: [wH2],
                rules: [{
                    conditions: [$H2],
                    rules: [{
                        conditions: [xH2, vH2],
                        rules: [{
                            conditions: [{
                                [o8]: T_,
                                [t8]: [YD0, NH2]
                            }, LH2],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: PC,
                                    headers: PC
                                },
                                [N4]: LZ
                            }],
                            [N4]: hL
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [N4]: Zo
                        }],
                        [N4]: hL
                    }, {
                        conditions: RH2,
                        rules: [{
                            conditions: [{
                                [o8]: T_,
                                [t8]: [NH2, YD0]
                            }],
                            rules: [{
                                conditions: [{
                                    [o8]: aY,
                                    [t8]: [{
                                        [o8]: JD0,
                                        [t8]: [bH2, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: PC,
                                    headers: PC
                                },
                                [N4]: LZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: PC,
                                    headers: PC
                                },
                                [N4]: LZ
                            }],
                            [N4]: hL
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [N4]: Zo
                        }],
                        [N4]: hL
                    }, {
                        conditions: OH2,
                        rules: [{
                            conditions: [LH2],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: PC,
                                    headers: PC
                                },
                                [N4]: LZ
                            }],
                            [N4]: hL
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [N4]: Zo
                        }],
                        [N4]: hL
                    }, qH2, {
                        endpoint: {
                            url: EH2,
                            properties: PC,
                            headers: PC
                        },
                        [N4]: LZ
                    }],
                    [N4]: hL
                }],
                [N4]: hL
            }, {
                error: "Invalid Configuration: Missing Region",
                [N4]: Zo
            }]
        };
    fH2.ruleSet = oh4
});