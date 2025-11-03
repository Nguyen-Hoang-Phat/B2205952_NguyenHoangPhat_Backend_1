class ApiError extends Error { 
    constructor(statusCode, message) { 
        super(); 
        this.statusCode = statusCode; 
        this.message = message; 
    }
} // ← Thêm dấu đóng ngoặc nhọn này

module.exports = ApiError;