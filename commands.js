import { data } from "./data.js";

export function runCommand(cmd) {
  switch (cmd) {
    case "whoami":
      return { type: "whoami", output: data["whoami"] || "No data" };

    case "skills":
      return { type: "text", output: data["skills"] || "No data" };

    case "experience":
      return { type: "text", output: data["experience"] || "No data" };

    case "projects":
      return { type: "text", output: data["projects"] || "No data" };

    case "certifications":
      return { type: "text", output: data["certifications"] || "No data" };

    case "blog":
      return { type: "text", output: data["blog"] || "No data" };

    case "contact":
      return { type: "text", output: data["contact"] || "No data" };

    case "help":
      return {
        type: "text",
        output: 
        `
        Available Commands:
          whoami          → Display profile summary
          skills          → View technical skills matrix
          experience      → Show professional journey
          projects        → List practical security projects
          certifications  → View certifications and progress
          blog            → Open learning resources & writeups
          contact         → Show contact and social links
          clear           → Clear terminal screen
          help            → Show this help menu

`
      };

    case "clear":
      return { type: "clear" };

    default:
      return { type: "text", output: "Command not found" };
  }
}
