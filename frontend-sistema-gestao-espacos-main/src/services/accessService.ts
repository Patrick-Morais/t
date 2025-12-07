import axiosInstance from "@/lib/axiosInstance";
import { redirect } from "next/navigation";

export const register = async (firstName: string, lastName: string, email: string, birthDate: string, phone: string, password: string) => {
  try {
    // Converter nomes dos campos para o formato esperado pelo backend
    const backendData = {
      email: email.trim().toLowerCase(),
      birth_date: birthDate, 
      password: password,
      profile: {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        phone: phone.replace(/\D/g, ''), // Apenas números
      }
    };

    const response = await axiosInstance.post("/accounts/register/", backendData);
    
    return response.data;
  } catch (error: any) {
    
    // Preserva informações específicas do erro da API
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    } else if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    } else if (error.response?.data?.detail) {
      throw new Error(error.response.data.detail);
    } else if (error.response?.data) {
      // Para erros de validação do Django que retornam objeto com campos
      if (typeof error.response.data === 'object') {
        const fieldErrors = Object.entries(error.response.data)
          .map(([field, messages]) => {
            const msgArray = Array.isArray(messages) ? messages : [messages];
            return `${field}: ${msgArray.join(', ')}`;
          })
          .join('; ');
        throw new Error(`Dados inválidos: ${fieldErrors}`);
      }
      throw new Error(JSON.stringify(error.response.data));
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error("Erro ao criar conta. Tente novamente.");
    }
  }
};

export const registerWithGoogle = async (token: string) => {
  try {
    const response = await axiosInstance.post("/register/google", { token });
    return response.data;
  } catch (error) {
    throw new Error("Failed to register with Google");
  }
}

export const login = async (email: string, password: string) => {
  try {
    const backendData = {
      email: email.trim().toLowerCase(),
      password: password
    };

    const response = await axiosInstance.post("/accounts/login/", backendData);

    // Apos o login redireciona para dashboard passando os dados do usuario para não
    // outra requisição para o backend
    //redirect("/dashboard", response.data);
    return response.data;

  } catch (error) {
    throw new Error("Failed to login");
  }
};

export const loginWithGoogle = async (token: string) => {
  try {
    const response = await axiosInstance.post("/login/google", { token });
    return response.data;
  } catch (error) {
    throw new Error("Failed to login with Google");
  }
};

export const logout = async () => {
  try {
    const response = await axiosInstance.post("/accounts/logout/");
    return response.data;
  } catch (error) {
    throw new Error("Failed to logout");
  }
};