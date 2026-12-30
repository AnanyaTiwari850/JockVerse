import mongoose from "mongoose";


const tournamentSchema = new mongoose.Schema({
    tournamentOrClub: {
        type: String, 
        default: ''
    },
    roleOrAchievement:{
        type: String,
        default: ''
    },
    year: {
        type: String,
        default: ''
    }
});


const ProfileSchema = new mongoose.Schema({
    userId: {
       type: mongoose.Schema.Types.ObjectId,
       ref:"User"
    },
    roleType: {
        type: String,
        enum: ["Athlete", "Coach"],
        default: "Athlete"
    },
    primarySport: {
        type: String,
        default: ''
    },
    bio: {
        type: String,
        default: ''
    },
    currentClubOrTeam: {
       type: String,
        default: ''
    },
    tournaments: {
        type: [tournamentSchema],
        default: []
    }
});


const Profile = mongoose.model('Profile',ProfileSchema);

export default Profile;