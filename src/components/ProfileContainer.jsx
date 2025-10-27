import ProfileCard from './ProfileCard';

function ProfileContainer() {
    const profiles = [
        { name: "Alex", age: 25, bio: "A software engineer who loves hiking." },
        { name: "Taylor", age: 30, bio: "A designer passionate about photography." },
        { name: "Jordan", age: 28, bio: "A project manager who enjoys cycling." }
    ];

    return (
        <div className="profile-container">
            <h1>User Profiles</h1>
            {profiles.map((profile, index) => (
                <ProfileCard
                    key={index}
                    name={profile.name}
                    age={profile.age}
                    bio={profile.bio}
                />
            ))}
        </div>
    );
}

export default ProfileContainer;