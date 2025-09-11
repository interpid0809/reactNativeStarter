// app/Signup.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" ,phone:""});

  return (
    <View className="flex-1 bg-green-800 justify-end items-center  w-[100%]">
      <View className="bg-white rounded-3xl w-full p-6 shadow-lg">
        <Text className="text-2xl font-bold text-center mb-6">Create Your Account</Text>

        <TextInput
          placeholder="Full Name"
          value={form.name}
          onChangeText={(t) => setForm({ ...form, name: t })}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
        />
            <TextInput
          placeholder="Phone"
          value={form.phone}
          onChangeText={(t) => setForm({ ...form, name: t })}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
        />
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          value={form.email}
          onChangeText={(t) => setForm({ ...form, email: t })}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={form.password}
          onChangeText={(t) => setForm({ ...form, password: t })}
          className="border border-gray-300 rounded-xl px-4 py-3 mb-3"
        />

        <TouchableOpacity className="bg-green-700 py-3 rounded-2xl mb-4">
          <Text className="text-center text-white font-semibold">Sign Up</Text>
        </TouchableOpacity>

        <Text className="text-center text-gray-600">
          Already have an account?{" "}
          <Text className="text-green-700 font-semibold" onPress={() => router.push("/(auth)/login")}>
            Log in
          </Text>
        </Text>
      </View>
    </View>
  );
}
