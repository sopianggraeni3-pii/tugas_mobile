// lib/services/product_service.dart
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/product_model.dart';

class ProductService {
  // Ganti IP sesuai device (10.0.2.2 untuk emulator)
  static const String baseUrl = 'http://10.108.14.101:3001/api';

  // GET - Ambil semua produk (tanpa auth)
  Future<List<ProductModel>> fetchProducts() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/products'));

      if (response.statusCode == 200) {
        List data = json.decode(response.body);
        return data.map((item) => ProductModel.fromJson(item)).toList();
      } else {
        throw Exception("Gagal mengambil data");
      }
    } catch (e) {
      throw Exception("Error koneksi: $e");
    }
  }

  // POST - Tambah produk (dengan auth)
  Future<String> createProduct({
    required String name,
    required double price,
    required String description,
    required String imageUrl,
    required String token,
  }) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/products'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
        body: json.encode({
          'name': name,
          'price': price,
          'description': description,
          'image_url': imageUrl,
        }),
      );

      if (response.statusCode == 201) {
        final data = json.decode(response.body);
        return data['message'];
      } else {
        throw Exception("Gagal menambah produk");
      }
    } catch (e) {
      throw Exception("Error koneksi: $e");
    }
  }

  // PUT - Edit produk (dengan auth)
  Future<String> updateProduct({
    required int id,
    required String name,
    required double price,
    required String description,
    required String imageUrl,
    required String token,
  }) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl/products/$id'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
        body: json.encode({
          'name': name,
          'price': price,
          'description': description,
          'image_url': imageUrl,
        }),
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return data['message'];
      } else {
        throw Exception("Gagal mengedit produk");
      }
    } catch (e) {
      throw Exception("Error koneksi: $e");
    }
  }

  // DELETE - Hapus produk (dengan auth)
  Future<String> deleteProduct({required int id, required String token}) async {
    try {
      final response = await http.delete(
        Uri.parse('$baseUrl/products/$id'),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $token',
        },
      );

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        return data['message'];
      } else {
        throw Exception("Gagal menghapus produk");
      }
    } catch (e) {
      throw Exception("Error koneksi: $e");
    }
  }
}
