const UserService = require('../service/index');
class UserController {
    constructor() {
        this.userService = new UserService();
    }
    async createUser(req, res) {
        try {
            const user = await this.userService.createUser(req.body);
            res.status(201).json({
                success: true,
                message: "Successful created a new user",
                data: user,
                err: {},
            });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}
module.exports = UserController;