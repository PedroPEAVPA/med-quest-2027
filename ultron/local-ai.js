/* ULTRON local runtime diagnostics.
 * No model downloads, external requests, API keys, or message uploads.
 * This only checks browser/device capabilities; it does not run an LLM.
 */
(function () {
  "use strict";
  function getMemoryLabel() {
    const value = navigator.deviceMemory;
    return typeof value === "number" ? "Aproximadamente " + value + " GB expostos pelo navegador" : "Não informada pelo navegador";
  }
  async function diagnose() {
    const result = {
      secureContext: window.isSecureContext === true,
      webgpu: false,
      adapter: false,
      memory: getMemoryLabel(),
      note: ""
    };
    if (!result.secureContext) {
      result.note = "O navegador não considera esta página um contexto seguro. Abra o site pelo endereço HTTPS.";
      return result;
    }
    if (!navigator.gpu || typeof navigator.gpu.requestAdapter !== "function") {
      result.note = "Este navegador não disponibiliza WebGPU nesta sessão. O ULTRON continuará no modo local básico.";
      return result;
    }
    try {
      const adapter = await navigator.gpu.requestAdapter();
      if (!adapter) {
        result.note = "WebGPU existe, mas não foi possível obter um adaptador gráfico. Nenhum modelo foi baixado.";
        return result;
      }
      result.webgpu = true;
      result.adapter = true;
      const limits = adapter.limits || {};
      result.maxBufferSize = typeof limits.maxBufferSize === "number"
        ? Math.round(limits.maxBufferSize / (1024 * 1024)) + " MB"
        : "Não informado";
      result.note = "WebGPU detectado. Isso ainda não garante memória suficiente nem compatibilidade com um modelo. Nenhum modelo foi baixado.";
    } catch (error) {
      result.note = "O teste de WebGPU falhou (" + (error && error.name ? error.name : "erro") + "). Nenhum modelo foi baixado.";
    }
    return result;
  }
  function render(result) {
    const el = document.getElementById("ultronLocalStatus");
    if (!el) return;
    const lines = [
      result.secureContext ? "Conexão segura: sim" : "Conexão segura: não",
      "WebGPU: " + (result.webgpu ? "disponível" : "indisponível"),
      "RAM reportada: " + result.memory
    ];
    if (result.maxBufferSize) lines.push("Limite de buffer gráfico: " + result.maxBufferSize);
    lines.push(result.note);
    el.textContent = lines.join(" · ");
  }
  document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("ultronLocalCheck");
    if (!button) return;
    button.addEventListener("click", async function () {
      button.disabled = true;
      button.textContent = "Verificando...";
      const status = document.getElementById("ultronLocalStatus");
      if (status) status.textContent = "Consultando apenas recursos informados pelo navegador...";
      try { render(await diagnose()); }
      catch (_) {
        if (status) status.textContent = "Não foi possível concluir o diagnóstico. O modo local básico continua disponível.";
      } finally {
        button.disabled = false;
        button.textContent = "Diagnosticar IA local";
      }
    });
  });
  window.ULTRONLocal = { diagnose: diagnose };
})();
