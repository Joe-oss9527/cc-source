var t82 = E((r82) => {
    Object.defineProperty(r82, "__esModule", {
        value: !0
    });
    r82.ruleSet = void 0;
    var u82 = "required",
        $4 = "type",
        n8 = "fn",
        a8 = "argv",
        C_ = "ref",
        S82 = !1,
        I50 = !0,
        K_ = "booleanEquals",
        mY = "stringEquals",
        m82 = "sigv4",
        d82 = "sts",
        c82 = "us-east-1",
        UZ = "endpoint",
        j82 = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        TL = "tree",
        Cr = "error",
        W50 = "getAttr",
        y82 = {
            [u82]: !1,
            [$4]: "String"
        },
        Y50 = {
            [u82]: !0,
            default: !1,
            [$4]: "Boolean"
        },
        l82 = {
            [C_]: "Endpoint"
        },
        k82 = {
            [n8]: "isSet",
            [a8]: [{
                [C_]: "Region"
            }]
        },
        dY = {
            [C_]: "Region"
        },
        _82 = {
            [n8]: "aws.partition",
            [a8]: [dY],
            assign: "PartitionResult"
        },
        p82 = {
            [C_]: "UseFIPS"
        },
        i82 = {
            [C_]: "UseDualStack"
        },
        oW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: m82,
                    signingName: d82,
                    signingRegion: c82
                }]
            },
            headers: {}
        },
        qC = {},
        x82 = {
            conditions: [{
                [n8]: mY,
                [a8]: [dY, "aws-global"]
            }],
            [UZ]: oW,
            [$4]: UZ
        },
        n82 = {
            [n8]: K_,
            [a8]: [p82, !0]
        },
        a82 = {
            [n8]: K_,
            [a8]: [i82, !0]
        },
        v82 = {
            [n8]: W50,
            [a8]: [{
                [C_]: "PartitionResult"
            }, "supportsFIPS"]
        },
        s82 = {
            [C_]: "PartitionResult"
        },
        b82 = {
            [n8]: K_,
            [a8]: [!0, {
                [n8]: W50,
                [a8]: [s82, "supportsDualStack"]
            }]
        },
        f82 = [{
            [n8]: "isSet",
            [a8]: [l82]
        }],
        h82 = [n82],
        g82 = [a82],
        QU4 = {
            version: "1.0",
            parameters: {
                Region: y82,
                UseDualStack: Y50,
                UseFIPS: Y50,
                Endpoint: y82,
                UseGlobalEndpoint: Y50
            },
            rules: [{
                conditions: [{
                    [n8]: K_,
                    [a8]: [{
                        [C_]: "UseGlobalEndpoint"
                    }, I50]
                }, {
                    [n8]: "not",
                    [a8]: f82
                }, k82, _82, {
                    [n8]: K_,
                    [a8]: [p82, S82]
                }, {
                    [n8]: K_,
                    [a8]: [i82, S82]
                }],
                rules: [{
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "ap-northeast-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "ap-south-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "ap-southeast-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "ap-southeast-2"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, x82, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "ca-central-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "eu-central-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "eu-north-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "eu-west-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "eu-west-2"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "eu-west-3"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "sa-east-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, c82]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "us-east-2"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "us-west-1"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    conditions: [{
                        [n8]: mY,
                        [a8]: [dY, "us-west-2"]
                    }],
                    endpoint: oW,
                    [$4]: UZ
                }, {
                    endpoint: {
                        url: j82,
                        properties: {
                            authSchemes: [{
                                name: m82,
                                signingName: d82,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: qC
                    },
                    [$4]: UZ
                }],
                [$4]: TL
            }, {
                conditions: f82,
                rules: [{
                    conditions: h82,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [$4]: Cr
                }, {
                    conditions: g82,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [$4]: Cr
                }, {
                    endpoint: {
                        url: l82,
                        properties: qC,
                        headers: qC
                    },
                    [$4]: UZ
                }],
                [$4]: TL
            }, {
                conditions: [k82],
                rules: [{
                    conditions: [_82],
                    rules: [{
                        conditions: [n82, a82],
                        rules: [{
                            conditions: [{
                                [n8]: K_,
                                [a8]: [I50, v82]
                            }, b82],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: qC,
                                    headers: qC
                                },
                                [$4]: UZ
                            }],
                            [$4]: TL
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [$4]: Cr
                        }],
                        [$4]: TL
                    }, {
                        conditions: h82,
                        rules: [{
                            conditions: [{
                                [n8]: K_,
                                [a8]: [v82, I50]
                            }],
                            rules: [{
                                conditions: [{
                                    [n8]: mY,
                                    [a8]: [{
                                        [n8]: W50,
                                        [a8]: [s82, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: qC,
                                    headers: qC
                                },
                                [$4]: UZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: qC,
                                    headers: qC
                                },
                                [$4]: UZ
                            }],
                            [$4]: TL
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [$4]: Cr
                        }],
                        [$4]: TL
                    }, {
                        conditions: g82,
                        rules: [{
                            conditions: [b82],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: qC,
                                    headers: qC
                                },
                                [$4]: UZ
                            }],
                            [$4]: TL
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [$4]: Cr
                        }],
                        [$4]: TL
                    }, x82, {
                        endpoint: {
                            url: j82,
                            properties: qC,
                            headers: qC
                        },
                        [$4]: UZ
                    }],
                    [$4]: TL
                }],
                [$4]: TL
            }, {
                error: "Invalid Configuration: Missing Region",
                [$4]: Cr
            }]
        };
    r82.ruleSet = QU4
});