export const tokens = {
  colors: {
    primary: "#2563EB",
    primary_hover: "#1D4ED8",
    primary_light: "#DBEAFE",
    success: "#16A34A",
    success_light: "#DCFCE7",
    warning: "#EAB308",
    warning_light: "#FEF9C3",
    danger: "#DC2626",
    danger_light: "#FEE2E2",
    info: "#3B82F6",
    info_light: "#DBEAFE",
    background_light: "#F9FAFB",
    background_dark: "#111827",
    surface_light: "#FFFFFF",
    surface_dark: "#1F2937",
    text_primary_light: "#111827",
    text_primary_dark: "#F9FAFB",
    text_secondary_light: "#6B7280",
    text_secondary_dark: "#9CA3AF",
    border_light: "#E5E7EB",
    border_dark: "#374151",
    chart_colors: ["#2563EB", "#16A34A", "#EAB308", "#DC2626", "#8B5CF6", "#EC4899"]
  },
  typography: {
    font_family: "Inter, sans-serif",
    headings: {
      h1: { size: "24px", weight: 700, line_height: "32px" },
      h2: { size: "20px", weight: 600, line_height: "28px" },
      h3: { size: "16px", weight: 600, line_height: "24px" }
    },
    body: { size: "14px", weight: 400, line_height: "20px" },
    small: { size: "12px", weight: 400, line_height: "16px" },
    kpi_value: { size: "32px", weight: 700, line_height: "40px" },
    kpi_label: { size: "14px", weight: 500, line_height: "20px" }
  },
  spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", "2xl": "48px" },
  border_radius: { sm: "4px", md: "8px", lg: "12px", full: "9999px" },
  shadows: {
    card: "0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)",
    card_hover: "0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)",
    dropdown: "0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)"
  },
  icon_image_style: "Lucide icons, 20px default size, stroke width 2, rounded caps",
  motion_interaction: "Transiciones de 300ms para hover y tema oscuro/claro. Tooltips con fade in 200ms. Spinner de carga animado."
}