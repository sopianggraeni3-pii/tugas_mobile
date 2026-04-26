// lib/models/product_model.dart

class ProductModel {
  final int id;
  final String name;
  final String price;
  final String imageUrl;
  final String description;

  ProductModel({
    required this.id,
    required this.name,
    required this.price,
    required this.imageUrl,
    required this.description,
  });

  // Fungsi untuk mengubah JSON dari API menjadi Object Flutter
  factory ProductModel.fromJson(Map<String, dynamic> json) {
    return ProductModel(
      id: json['id'] ?? 0,
      name: json['name'] ?? 'Unknown',
      price: json['price'] ?? '0',
      imageUrl: json['image_url'] ?? '',
      description: json['description'] ?? '',
    );
  }
}
