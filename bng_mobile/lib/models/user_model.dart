// filepath: bng_mobile/lib/models/user_model.dart
class UserModel {
  final int? id;
  final String username;
  final String? token;
  final String? refreshToken;

  UserModel({this.id, required this.username, this.token, this.refreshToken});

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'],
      username: json['username'] ?? '',
      token: json['token'],
      refreshToken: json['refreshToken'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'username': username,
      'token': token,
      'refreshToken': refreshToken,
    };
  }
}
