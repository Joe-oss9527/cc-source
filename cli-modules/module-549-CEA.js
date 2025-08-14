var CEA = E((VEA) => {
    Object.defineProperty(VEA, "__esModule", {
        value: !0
    });
    VEA.ruleSet = void 0;
    var YEA = "required",
        Vz = "fn",
        Kz = "argv",
        hi = "ref",
        tzA = !0,
        ezA = "isSet",
        VQ1 = "booleanEquals",
        bi = "error",
        fi = "endpoint",
        mO = "tree",
        Ge1 = "PartitionResult",
        Fe1 = "getAttr",
        AEA = {
            [YEA]: !1,
            type: "String"
        },
        BEA = {
            [YEA]: !0,
            default: !1,
            type: "Boolean"
        },
        QEA = {
            [hi]: "Endpoint"
        },
        WEA = {
            [Vz]: VQ1,
            [Kz]: [{
                [hi]: "UseFIPS"
            }, !0]
        },
        JEA = {
            [Vz]: VQ1,
            [Kz]: [{
                [hi]: "UseDualStack"
            }, !0]
        },
        Xz = {},
        ZEA = {
            [Vz]: Fe1,
            [Kz]: [{
                [hi]: Ge1
            }, "supportsFIPS"]
        },
        XEA = {
            [hi]: Ge1
        },
        DEA = {
            [Vz]: VQ1,
            [Kz]: [!0, {
                [Vz]: Fe1,
                [Kz]: [XEA, "supportsDualStack"]
            }]
        },
        GEA = [WEA],
        FEA = [JEA],
        IEA = [{
            [hi]: "Region"
        }],
        tCQ = {
            version: "1.0",
            parameters: {
                Region: AEA,
                UseDualStack: BEA,
                UseFIPS: BEA,
                Endpoint: AEA
            },
            rules: [{
                conditions: [{
                    [Vz]: ezA,
                    [Kz]: [QEA]
                }],
                rules: [{
                    conditions: GEA,
                    error: "Invalid Configuration: FIPS and custom endpoint are not supported",
                    type: bi
                }, {
                    conditions: FEA,
                    error: "Invalid Configuration: Dualstack and custom endpoint are not supported",
                    type: bi
                }, {
                    endpoint: {
                        url: QEA,
                        properties: Xz,
                        headers: Xz
                    },
                    type: fi
                }],
                type: mO
            }, {
                conditions: [{
                    [Vz]: ezA,
                    [Kz]: IEA
                }],
                rules: [{
                    conditions: [{
                        [Vz]: "aws.partition",
                        [Kz]: IEA,
                        assign: Ge1
                    }],
                    rules: [{
                        conditions: [WEA, JEA],
                        rules: [{
                            conditions: [{
                                [Vz]: VQ1,
                                [Kz]: [tzA, ZEA]
                            }, DEA],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "FIPS and DualStack are enabled, but this partition does not support one or both",
                            type: bi
                        }],
                        type: mO
                    }, {
                        conditions: GEA,
                        rules: [{
                            conditions: [{
                                [Vz]: VQ1,
                                [Kz]: [ZEA, tzA]
                            }],
                            rules: [{
                                conditions: [{
                                    [Vz]: "stringEquals",
                                    [Kz]: [{
                                        [Vz]: Fe1,
                                        [Kz]: [XEA, "name"]
                                    }, "aws-us-gov"]
                                }],
                                endpoint: {
                                    url: "https://portal.sso.{Region}.amazonaws.com",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }, {
                                endpoint: {
                                    url: "https://portal.sso-fips.{Region}.{PartitionResult#dnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "FIPS is enabled but this partition does not support FIPS",
                            type: bi
                        }],
                        type: mO
                    }, {
                        conditions: FEA,
                        rules: [{
                            conditions: [DEA],
                            rules: [{
                                endpoint: {
                                    url: "https://portal.sso.{Region}.{PartitionResult#dualStackDnsSuffix}",
                                    properties: Xz,
                                    headers: Xz
                                },
                                type: fi
                            }],
                            type: mO
                        }, {
                            error: "DualStack is enabled but this partition does not support DualStack",
                            type: bi
                        }],
                        type: mO
                    }, {
                        endpoint: {
                            url: "https://portal.sso.{Region}.{PartitionResult#dnsSuffix}",
                            properties: Xz,
                            headers: Xz
                        },
                        type: fi
                    }],
                    type: mO
                }],
                type: mO
            }, {
                error: "Invalid Configuration: Missing Region",
                type: bi
            }]
        };
    VEA.ruleSet = tCQ
});