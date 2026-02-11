const API_URL = 'http://localhost:5000';

async function handleResponse(response) {
  if (!response.ok) {
    let errorData;
    try {
      errorData = await response.json();
    } catch (e) {
      console.error("La respuesta de error no era JSON:", e);
      errorData = { error: `Error del servidor: ${response.status}. Inténtalo más tarde.` };
    }
    // MEJORA: Lanzar un error más descriptivo.
    // Si hay un mensaje en la respuesta, úsalo. Si no, convierte el objeto a string.
    const errorMessage = errorData?.message || errorData?.error || JSON.stringify(errorData);
    throw new Error(errorMessage);
  }

  try {
    const data = await response.json();
    return data;
  } catch (e) {
    console.error("La respuesta fue 'ok' pero el JSON era inválido:", e);
    throw new Error('Respuesta inválida del servidor.');
  }
}

export async function login(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  });
  
  // handleResponse lanza un error si response.ok es false o si el JSON es inválido
  return await handleResponse(response);
}

export async function getAprendices() {
  try {
    const response = await fetch(`${API_URL}/Aprendiz/lista`);
    return await handleResponse(response);
  } catch (error) {
    console.error('Error en getAprendices:', error.message);
    return { success: false, error: error.message };
  }
}

export async function getAprendicesConToken(token) {
  try {
    const response = await fetch(`${API_URL}/Aprendiz/lista`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    return await handleResponse(response);
  } catch (error) {
    console.error('Error en getAprendicesConToken:', error.message);
    return { success: false, error: error.message };
  }
}