// Hybrid voice assistant routing: online -> Groq Llama 3.3 70B, offline -> Qwen3-1.7B (Q4_K_M) via llama.cpp.
// An illustration of the switch, not the app.

export default function init(root) {
  const net = root.querySelector('[data-v-net]');
  const status = root.querySelector('[data-v-status]');
  const route = root.querySelector('[data-v-route]');
  const said = root.querySelector('[data-v-said]');
  let last = null;

  function render() {
    const online = net.checked;
    status.textContent = online ? 'Wi-Fi connected' : 'Airplane mode';
    route.innerHTML = `
      <span class="node ${online ? 'is-on' : ''}">Groq<br>Llama 3.3 70B</span>
      <span class="arrow" aria-hidden="true">${online ? '&larr;' : '&rarr;'}</span>
      <span class="node ${online ? '' : 'is-on'}">On device<br>Qwen3-1.7B Q4_K_M</span>
      <span class="sr">${online ? 'Routing to Groq Llama 3.3 70B in the cloud' : 'Routing to Qwen3-1.7B on the device through llama.cpp'}</span>`;
    if (last) speak(last);
  }
  function speak(cmd) {
    last = cmd;
    const online = net.checked;
    said.textContent = `"${cmd}" → ${online ? 'Groq Llama 3.3 70B (cloud)' : 'Qwen3-1.7B via llama.cpp (on the phone)'} parses the intent → Android runs the action.`;
  }
  net.addEventListener('change', render);
  root.querySelectorAll('[data-v-act]').forEach((b) => b.addEventListener('click', () => speak(b.dataset.vAct)));
  render();
}
