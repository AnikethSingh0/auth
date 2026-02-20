const userRepository = require('../repository/index');
class UserService {
    constructor() {
        this.userRepository = new userRepository();
    }
    async createUser(data) {
        try {
            const user = await this.userRepository.create(data);
            return user;
        } catch (error) {
            throw error;
        }
    }
}
module.exports = UserService;