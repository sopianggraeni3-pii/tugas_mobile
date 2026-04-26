// filepath: bng_mobile/lib/services/auth_service.dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/user_model.dart';

class AuthService {
  // Ganti IP sesuai device (10.0.2.2 untuk emulator Android)
  static const String baseUrl = 'http://10.108.14.101:3001/api';

  Future<UserModel> login(String username, String password) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/login'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode({'username': username, 'password': password}),
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return UserModel(
          username: username,
          token: data['token'],
          refreshToken: data['refreshToken'],
        );
      } else {
        final data = json.decode(response.body);
        throw Exception(data['message'] ?? 'Login gagal');
      }
    } catch (e) {
      throw Exception('Error koneksi: $e');
    }
  }

  Future<String> register(String username, String password) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/register'),
        headers: {'Content-Type': 'application/json'},
        body: json.encode({'username': username, 'password': password}),
      );

      if (response.statusCode == 201) {
        final data = json.decode(response.body);
        return data['message'];
      } else {
        final data = json.decode(response.body);
        throw Exception(data['message'] ?? 'Register gagal');
      }
    } catch (e) {
      throw Exception('Error koneksi: $e');
    }
  }

  Future<String> logout(String token) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/logout'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
        body: json.encode({'token': token}),
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return data['message'];
      } else {
        throw Exception('Logout gagal');
      }
    } catch (e) {
      throw Exception('Error koneksi: $e');
    }
  }
}
