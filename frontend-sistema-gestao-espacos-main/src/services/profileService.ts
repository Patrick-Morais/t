import axiosInstance from "@/lib/axiosInstance";

export interface UserData {
  email: string;
  birth_date: string;
  profile: {
    id: string;
    first_name: string;
    last_name: string;
    phone: string;
    profile_picture: null;
  }
}

export const getProfile = async (): Promise<UserData> => {
  try {
    const response = await axiosInstance.get<UserData>("/accounts/profile/");
    return response.data;

  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};

export const updateProfile = async (data: UserData): Promise<UserData> => {
  try {
    const backendData = {...data};

    const response = await axiosInstance.put<UserData>("/accounts/profile/", backendData);
    return response.data;

  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
};
