import IconByName from "@mat3ra/cove/dist/mui/components/icon";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import React from "react";

interface ScalarProps {
    value: string | number;
    icon: string;
    title: string;
    units?: string;
}

export function Scalar({ icon, title, units, value }: ScalarProps) {
    return (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Box
                className="chart"
                sx={{
                    px: 2,
                }}
            >
                <IconByName name={icon} fontSize="large" />
            </Box>
            <Box className="count">
                <Typography
                    variant="body2"
                    className="scalar-title"
                    sx={{
                        color: "text.primary",
                    }}
                >
                    {title} ({units})
                </Typography>
                <Typography variant="h5" className="scalar-value">
                    {value}
                </Typography>
            </Box>
        </Box>
    );
}
