"use client";
import { Box } from "@mui/material";
import HelpOutlineSharpIcon from "@mui/icons-material/HelpOutlineSharp";
import { useRouter } from "next/navigation";

export default function AuthLayout({ children }) {
  const router = useRouter();
  return (
    <section>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          paddingY: "32px",
          background: "#003b95",
        }}
      >
        <Box
          onClick={() => router.push("/")}
          sx={{
            fontSize: "22px",
            fontWeight: "700",
            color: "White",
            cursor: "pointer",
          }}
        >
          Verhuren
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Box sx={{ cursor: "pointer", color: "White" }}>Flag</Box>
          <Box>
            <HelpOutlineSharpIcon
              sx={{
                width: "30px",
                height: "30px",
                color: "#fff",
                cursor: "pointer",
              }}
            />
          </Box>
        </Box>
      </Box>
      {children}
    </section>
  );
}
