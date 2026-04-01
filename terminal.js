import { runCommand } from "./commands.js";

window.onload = () => {
  const terminal = document.getElementById("terminal");

  let history = [];
  let index = -1;

  function print(text) {
    const div = document.createElement("div");
    div.className = "line";
    div.textContent = text;
    terminal.appendChild(div);
  }

  function typeEffect(text, speed = 10) {
    return new Promise((resolve) => {
      let i = 0;
      const div = document.createElement("div");
      div.className = "line";
      terminal.appendChild(div);

      function type() {
        if (i < text.length) {
          div.textContent += text[i++];
          setTimeout(type, speed);
        } else {
          resolve();
        }
      }

      type();
    });
  }

  function createInput() {
    const wrapper = document.createElement("div");
    wrapper.className = "input-line";

    const prompt = document.createElement("span");
    prompt.className = "prompt";
    prompt.textContent = "varun@portfolio:~$";

    const input = document.createElement("input");

    wrapper.appendChild(prompt);
    wrapper.appendChild(input);
    terminal.appendChild(wrapper);

    input.focus();

    input.addEventListener("keydown", async (e) => {
      if (e.key === "Enter") {
        const cmd = input.value.trim().toLowerCase();
        history.push(cmd);
        index = history.length;

        input.disabled = true;

        print("> " + cmd);

        let result;
        try {
          result = runCommand(cmd);
        } catch (err) {
          print("Error executing command");
          console.error(err);
          createInput();
          return;
        }

        if (!result || !result.type) {
          print("Invalid command response");
          createInput();
          return;
        }

        if (result.type === "clear") {
          terminal.innerHTML = "";
          createInput();
          return;
        }

        if (result.type === "whoami") {
          const name = document.createElement("div");
          name.className = "big-name";
          name.textContent = "KENDOLE VARUN KUMAR";
          terminal.appendChild(name);

          await typeEffect(result.output || "");
        } else {
          await typeEffect(result.output || "");
        }

        createInput();
      }

      if (e.key === "ArrowUp") {
        if (index > 0) input.value = history[--index];
      }

      if (e.key === "ArrowDown") {
        if (index < history.length - 1) input.value = history[++index];
        else input.value = "";
      }
    });
  }

  print("Welcome to Varun's Offensive Security Terminal");
  print("Type 'help' to begin");

  createInput();
};
