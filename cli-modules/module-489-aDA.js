var aDA = E((iDA) => {
    Object.defineProperty(iDA, "__esModule", {
        value: !0
    });
    iDA.ruleSet = void 0;
    var bDA = "required",
        z4 = "type",
        u8 = "fn",
        m8 = "argv",
        yy = "ref",
        RDA = !1,
        Ir1 = !0,
        jy = "booleanEquals",
        EY = "stringEquals",
        fDA = "sigv4",
        hDA = "sts",
        gDA = "us-east-1",
        IZ = "endpoint",
        ODA = "https://sts.{Region}.{PartitionResult#dnsSuffix}",
        RN = "tree",
        Yi = "error",
        Wr1 = "getAttr",
        TDA = {
            [bDA]: !1,
            [z4]: "String"
        },
        Yr1 = {
            [bDA]: !0,
            default: !1,
            [z4]: "Boolean"
        },
        uDA = {
            [yy]: "Endpoint"
        },
        PDA = {
            [u8]: "isSet",
            [m8]: [{
                [yy]: "Region"
            }]
        },
        UY = {
            [yy]: "Region"
        },
        SDA = {
            [u8]: "aws.partition",
            [m8]: [UY],
            assign: "PartitionResult"
        },
        mDA = {
            [yy]: "UseFIPS"
        },
        dDA = {
            [yy]: "UseDualStack"
        },
        gW = {
            url: "https://sts.amazonaws.com",
            properties: {
                authSchemes: [{
                    name: fDA,
                    signingName: hDA,
                    signingRegion: gDA
                }]
            },
            headers: {}
        },
        aK = {},
        jDA = {
            conditions: [{
                [u8]: EY,
                [m8]: [UY, "aws-global"]
            }],
            [IZ]: gW,
            [z4]: IZ
        },
        cDA = {
            [u8]: jy,
            [m8]: [mDA, !0]
        },
        lDA = {
            [u8]: jy,
            [m8]: [dDA, !0]
        },
        yDA = {
            [u8]: Wr1,
            [m8]: [{
                [yy]: "PartitionResult"
            }, "supportsFIPS"]
        },
        pDA = {
            [yy]: "PartitionResult"
        },
        kDA = {
            [u8]: jy,
            [m8]: [!0, {
                [u8]: Wr1,
                [m8]: [pDA, "supportsDualStack"]
            }]
        },
        _DA = [{
            [u8]: "isSet",
            [m8]: [uDA]
        }],
        xDA = [cDA],
        vDA = [lDA],
        KQQ = {
            version: "1.0",
            parameters: {
                Region: TDA,
                UseDualStack: Yr1,
                UseFIPS: Yr1,
                Endpoint: TDA,
                UseGlobalEndpoint: Yr1
            },
            rules: [{
                conditions: [{
                    [u8]: jy,
                    [m8]: [{
                        [yy]: "UseGlobalEndpoint"
                    }, Ir1]
                }, {
                    [u8]: "not",
                    [m8]: _DA
                }, PDA, SDA, {
                    [u8]: jy,
                    [m8]: [mDA, RDA]
                }, {
                    [u8]: jy,
                    [m8]: [dDA, RDA]
                }],
                rules: [{
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-northeast-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-south-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-southeast-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ap-southeast-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, jDA, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "ca-central-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-central-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-north-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "eu-west-3"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "sa-east-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, gDA]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-east-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-west-1"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    conditions: [{
                        [u8]: EY,
                        [m8]: [UY, "us-west-2"]
                    }],
                    endpoint: gW,
                    [z4]: IZ
                }, {
                    endpoint: {
                        url: ODA,
                        properties: {
                            authSchemes: [{
                                name: fDA,
                                signingName: hDA,
                                signingRegion: "{Region}"
                            }]
                        },
                        headers: aK
                    },
                    [z4]: IZ
                }],
                [z4]: RN
            }, {
                conditions: _DA,
                rules: [{
                    conditions: xDA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    [z4]: Yi
                }, {
                    conditions: vDA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    [z4]: Yi
                }, {
                    endpoint: {
                        url: uDA,
                        properties: aK,
                        headers: aK
                    },
                    [z4]: IZ
                }],
                [z4]: RN
            }, {
                conditions: [PDA],
                rules: [{
                    conditions: [SDA],
                    rules: [{
                        conditions: [cDA, lDA],
                        rules: [{
                            conditions: [{
                                [u8]: jy,
                                [m8]: [Ir1, yDA]
                            }, kDA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, {
                        conditions: xDA,
                        rules: [{
                            conditions: [{
                                [u8]: jy,
                                [m8]: [yDA, Ir1]
                            }],
                            rules: [{
                                conditions: [{
                                    [u8]: EY,
                                    [m8]: [{
                                        [u8]: Wr1,
                                        [m8]: [pDA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://sts.{Region}.amazonaws.com",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }, {
                                endpoint: {
                                    url: "https://sts-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, {
                        conditions: vDA,
                        rules: [{
                            conditions: [kDA],
                            rules: [{
                                endpoint: {
                                    url: "https://sts.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: aK,
                                    headers: aK
                                },
                                [z4]: IZ
                            }],
                            [z4]: RN
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            [z4]: Yi
                        }],
                        [z4]: RN
                    }, jDA, {
                        endpoint: {
                            url: ODA,
                            properties: aK,
                            headers: aK
                        },
                        [z4]: IZ
                    }],
                    [z4]: RN
                }],
                [z4]: RN
            }, {
                error: "Invalid Configuration: Missing Region",
                [z4]: Yi
            }]
        };
    iDA.ruleSet = KQQ
});