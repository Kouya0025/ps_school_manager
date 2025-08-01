import db from "../connect.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerStudent = (req, res) => {
    // CHECK IF USER ALREADY EXIST
    const q = "SELECT * FROM users WHERE identifiant = ?";
    
    db.query(q, [req.body.matricule], (err, data) => {
        if (err) return res.status(500).json(err);
        if (data.length) return res.status(409).json("Student already exists!");
        
        // HASHED PASSWORD
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(req.body.password, salt);
        
        const q = "INSERT INTO student (`matricule`, `name`,`surname`, `gender`, `birth_date`, `birth_place`, `password`,`id_class`) VALUE (?)";
        const values = [
            req.body.matricule,
            req.body.name,
            req.body.surname,
            req.body.gender,
            req.body.birth_date,
            req.body.birth_place,
            hashedPassword,
            req.body.id_class,
        ];
        
        db.query(q, [values], (err, data) => {
            if (err) return res.status(500).json(err);
            
            const q = "SELECT id FROM student WHERE matricule = ?";
            
            db.query(q, [req.body.matricule], (err, data) => {
                if (err) return res.status(500).json(err);
                createUser(req.body.matricule, hashedPassword, "eleve", data[0].id)
            });
            
            return res.status(200).json("Student has been created.");
        })
    });
}

export const registerTeacher = (req, res) => {
    // CHECK IF USER ALREADY EXIST
    const q = "SELECT * FROM users WHERE identifiant = ?";
    
    db.query(q, [req.body.email], (err, data) => {
        if (err) return res.status(500).json(err);
        if (data.length) return res.status(409).json("Teacher already exists!");
        
        // HASHED PASSWORD
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(req.body.password, salt);
        
        const q = "INSERT INTO teacher (`name`,`surname`, `gender`, `email`, `password`) VALUE (?)";
        const values = [
            req.body.name,
            req.body.surname,
            req.body.gender,
            req.body.email,
            hashedPassword,
        ];
        
        db.query(q, [values], (err, data) => {
            if (err) return res.status(500).json(err);
            
            const q = "SELECT id FROM teacher WHERE email = ?";
            
            db.query(q, [req.body.email], (err, data) => {
                if (err) return res.status(500).json(err);
                createUser(req.body.email, hashedPassword, "professeur", data[0].id)
            });
            
            return res.status(200).json("Teacher has been created.");
        })
    });
}

export const registerAdmin = (req, res) => {
    // CHECK IF USER ALREADY EXIST
    const q = "SELECT * FROM users WHERE identifiant = ?";
    
    db.query(q, [req.body.email], (err, data) => {
        if (err) return res.status(500).json(err);
        if (data.length) return res.status(409).json("Admin already exists!");
        
        // HASHED PASSWORD
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(req.body.password, salt);
        
        const q = "INSERT INTO admin (`name`,`surname`, `email`, `password`) VALUE (?)";
        const values = [
            req.body.name,
            req.body.surname,
            req.body.email,
            hashedPassword,
        ];
        
        db.query(q, [values], (err, data) => {
            if (err) return res.status(500).json(err);
            
            const q = "SELECT id FROM admin WHERE email = ?";
            
            db.query(q, [req.body.email], (err, data) => {
                if (err) return res.status(500).json(err);
                createUser(req.body.email, hashedPassword, "admin", data[0].id)
            });
            
            return res.status(200).json("Admin has been created.");
        })
    });
}

const createUser = (identifiant, password, role, idRole) => {
    const q = "INSERT INTO users (`identifiant`,`password`,`role`, `id_role`) VALUE (?)";
    const values = [identifiant, password, role, idRole];
    db.query(q, [values] );
}

export const updateStudent = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not authenticated!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role == 'admin' || userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "UPDATE student SET `matricule`=?, `name`=?,`surname`=?,`gender`=?,`birth_date`=?,`birth_place`=?,`id_class`=? WHERE id=? ";
        const values = [
            req.body.matricule,
            req.body.name,
            req.body.surname,
            req.body.gender,
            req.body.birth_date,
            req.body.birth_place,
            req.body.id_class,
            req.body.id
        ];
        
        db.query( q, values, (err, data) => {
            if (err) res.status(500).json(err);
            if (data.affectedRows > 0) {
                updateUser(req.body.matricule, req.body.id, 'eleve')
                return res.json("Student Updated!");
            }
            return res.status(403).json("You can update only your post!");
        });
    });
}

export const updateTeacher = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not authenticated!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role == 'admin' || userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "UPDATE teacher SET `email`=?, `name`=?,`surname`=?,`gender`=? WHERE id=?";
        const values = [
            req.body.email,
            req.body.name,
            req.body.surname,
            req.body.gender,
            req.body.id
        ];
        
        db.query( q, values, (err, data) => {
            if (err) res.status(500).json(err);
            if (data.affectedRows > 0) {
                updateUser(req.body.email, req.body.id, 'professeur')
                return res.json("Teacher Updated!");
            }
        });
    });
}

export const updateAdmin = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not authenticated!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role == 'admin' || userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "UPDATE admin SET `email`=?, `name`=?,`surname`=? WHERE id=?";
        const values = [
            req.body.email,
            req.body.name,
            req.body.surname,
            req.body.id
        ];
        
        db.query( q, values, (err, data) => {
            if (err) res.status(500).json(err);
            if (data.affectedRows > 0) {
                updateUser(req.body.email, req.body.id, 'admin')
                return res.json("Admin Updated!");
            }
        });
    });
}

const updateUser = (identifiant, idRole, role) => {
    const q = "UPDATE users SET `identifiant`=? WHERE id_role=? AND role=?"
    const values = [identifiant, idRole, role];
    db.query(q, values);
}

export const deleteStudent = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role == 'admin' || userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "DELETE FROM student WHERE `id`=?";
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);
            if(data.affectedRows>0) {
                deleteUser(req.params.id, 'eleve')
                return res.status(200).json("Student has been deleted.");
            }
        });
    });
};

export const deleteTeacher = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role == 'admin' || userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "DELETE FROM teacher WHERE `id`=?";
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);
            if(data.affectedRows>0) {
                deleteUser(req.params.id, 'professeur')
                return res.status(200).json("Teacher has been deleted.");
            }
        });
    });
};

export const deleteAdmin = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        if (!(userInfo.role =='super_admin')) return res.status(403).json("Not allowed!");
        
        const q = "DELETE FROM admin WHERE `id`=?";
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);
            if(data.affectedRows>0) {
                deleteUser(req.params.id, 'admin')
                return res.status(200).json("Admin has been deleted.");
            }
        });
    });
};

const deleteUser = (idRole, role) => {
    const q = "DELETE FROM users WHERE id_role=? AND role=?";
    const values = [idRole, role];
    db.query(q, values, (err) => {
        console.log(err)
    });
}


export const getStudents = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM student";
        
        db.query(q, [], (err, data) => {
            if (err) return res.status(500).json(err);

            let filtredData = []
            for (let i = 0; i < data.length; i++) {
                const { password, ...info } = data[i];
                filtredData.push(info)
            }

            return res.status(200).json(filtredData);
        });
    });
};

export const getStudent = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM student WHERE id=?";
        
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length == 0) return res.status(404).json("Student not found");
            const { password, ...info } = data[0];

            return res.status(200).json(info);
        });
    });
};

export const getClassStudents = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM student WHERE id_class=?";
        
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length == 0) return res.status(404).json("Students not found");
            let filtredData = []
            for (let i = 0; i < data.length; i++) {
                const { password, ...info } = data[i];
                filtredData.push(info)
            }

            return res.status(200).json(filtredData);
        });
    });
};

export const getTeachers = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM teacher";
        
        db.query(q, [], (err, data) => {
            if (err) return res.status(500).json(err);

            let filtredData = []
            for (let i = 0; i < data.length; i++) {
                const { password, ...info } = data[i];
                filtredData.push(info)
            }

            return res.status(200).json(filtredData);
        });
    });
};

export const getTeacher = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM teacher WHERE id=?";
        
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length == 0) return res.status(404).json("Teacher not found");
            const { password, ...info } = data[0];

            return res.status(200).json(info);
        });
    });
};

export const getAdmins = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM admin";
        
        db.query(q, [], (err, data) => {
            if (err) return res.status(500).json(err);

            let filtredData = []
            for (let i = 0; i < data.length; i++) {
                const { password, role, ...info } = data[i];
                if (role == 'admin') filtredData.push(info)
            }

            return res.status(200).json(filtredData);
        });
    });
};

export const getAdmin = (req, res) => {
    const token = req.cookies.accessToken;
    if (!token) return res.status(401).json("Not logged in!");
    
    jwt.verify(token, "secretkey", (err, userInfo) => {
        if (err) return res.status(403).json("Token is not valid!");
        
        const q = "SELECT * FROM admin WHERE id=?";
        
        db.query(q, [req.params.id], (err, data) => {
            if (err) return res.status(500).json(err);

            if (data.length == 0) return res.status(404).json("Admin not found");
            const { password, ...info } = data[0];

            return res.status(200).json(info);
        });
    });
};