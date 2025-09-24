const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const userSchema = mongoose.Schema(
  {
    id: {
      type: String,
      default: () => uuidv4(),
      unique: true,
      immutable: true,
    },
    fullname: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone_number: {
      type: String,
      required: true,
    },
    document_url: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: Number,
      required: true,
      validate: {
        validator: async function(value) {
          const Role = mongoose.model('Role');
          const role = await Role.findOne({ id: value });
          return role !== null;
        },
        message: 'Invalid role ID'
      }
    },
     is_verified: {
      type: Boolean,
      required: true,
      default: false
    },
    is_active: {
      type: Boolean,
      required: true,
      default: true
    },

  },
  { timestamps: true, versionKey: false }
);

userSchema.pre('find', function() {
  this.populate('role', 'name description');
});

userSchema.pre('findOne', function() {
  this.populate('role', 'name description');
});

const User = mongoose.model("User", userSchema);

module.exports = User;
