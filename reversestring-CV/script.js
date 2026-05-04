const inputText = document.getElementById('inputText');
const reverseBtn = document.getElementById('reverseBtn');
const clearBtn = document.getElementById('clearBtn');
const realtimeCheckbox = document.getElementById('realtimeCheckbox');
const errorMsg = document.getElementById('error');
const result = document.getElementById('result');

const MAX_LENGTH = 1000;
const MIN_CHARS_TO_ENABLE = 3;  // caracteres no-espacio mínimos para habilitar el botón

const INVALID_CHARS_REGEX = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F\u2028\u2029\uFEFF\u200B-\u200F]/g;

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

function clearMessages() {
  errorMsg.textContent = '';
  result.textContent   = '';
}

function showError(message) {
  errorMsg.textContent = message;
  result.textContent   = '';
}

function reverseString(str) {
  return [...str].reverse().join('');
}

function getInvalidChars(str) {
  const matches = str.match(INVALID_CHARS_REGEX);
  if (!matches) return [];
  return [...new Set(matches)].map(
    char => `U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`
  );
}

// Cuenta caracteres que no son espacios
function countNonSpaceChars(str) {
  return [...str].filter(char => char !== ' ').length;
}

// ---------------------------------------------------------------------------
// Validación
// ---------------------------------------------------------------------------

function validate(value) {
  if (value.trim() === '') {
    inputText.value = '';
    showError('El campo no puede estar vacío. Por favor ingresá algún contenido.');
    return false;
  }

  if (value.length > MAX_LENGTH) {
    showError(`El texto supera los ${MAX_LENGTH} caracteres permitidos (tiene ${value.length}). Por favor reducí el contenido.`);
    return false;
  }

  const invalidChars = getInvalidChars(value);
  if (invalidChars.length > 0) {
    showError(`El texto contiene caracteres inválidos que no pueden procesarse: ${invalidChars.join(', ')}`);
    return false;
  }

  return true;
}

// ---------------------------------------------------------------------------
// Estado del botón Invertir
// ---------------------------------------------------------------------------

// Habilita el botón solo si hay al menos MIN_CHARS_TO_ENABLE caracteres no-espacio
// y el modo tiempo real está desactivado (en tiempo real el botón está oculto)
function updateReverseBtn() {
  const eligible = countNonSpaceChars(inputText.value) >= MIN_CHARS_TO_ENABLE;
  reverseBtn.disabled = !eligible;
}

// ---------------------------------------------------------------------------
// Handlers
// ---------------------------------------------------------------------------

function handleReverse() {
  clearMessages();
  const value = inputText.value;
  if (!validate(value)) return;
  result.textContent = `Resultado: ${reverseString(value)}`;
}

// Impide espacios al inicio: si el primer carácter escrito es un espacio se descarta
function handleInput() {
  // Eliminar espacios iniciales
  if (inputText.value.startsWith(' ')) {
    inputText.value = inputText.value.trimStart();
  }

  // Modo tiempo real: invertir mientras se escribe
  if (realtimeCheckbox.checked) {
    clearMessages();
    const value = inputText.value;
    if (value === '') {
      result.textContent = '';
      return;
    }
    // En tiempo real se muestran errores de caracteres inválidos pero no se bloquea la escritura
    const invalidChars = getInvalidChars(value);
    if (invalidChars.length > 0) {
      showError(`El texto contiene caracteres inválidos que no pueden procesarse: ${invalidChars.join(', ')}`);
      return;
    }
    result.textContent = `Resultado: ${reverseString(value)}`;
    return;
  }

  // Modo manual: solo actualizar el estado del botón
  updateReverseBtn();
}

function handleCheckboxChange() {
  const isRealtime = realtimeCheckbox.checked;

  // Ocultar/mostrar el botón Invertir
  reverseBtn.style.display = isRealtime ? 'none' : '';

  clearMessages();

  if (isRealtime) {
    // Activar tiempo real: disparar inversión con el valor actual si lo hay
    handleInput();
  } else {
    // Volver a modo manual: limpiar resultado y recalcular estado del botón
    result.textContent = '';
    updateReverseBtn();
  }
}

// Restaura el estado inicial completo incluyendo el checkbox
function handleClear() {
  inputText.value          = '';
  realtimeCheckbox.checked = false;
  reverseBtn.style.display = '';   // asegura que el botón sea visible
  reverseBtn.disabled      = true; // vuelve al estado inicial: deshabilitado
  clearMessages();
  inputText.focus();
}

// ---------------------------------------------------------------------------
// Event listeners
// ---------------------------------------------------------------------------

reverseBtn.addEventListener('click', handleReverse);
clearBtn.addEventListener('click', handleClear);
inputText.addEventListener('input', handleInput);
realtimeCheckbox.addEventListener('change', handleCheckboxChange);