import { dailyShuffle } from "./shuffleUtils";

/**
 * Utility function to parse JSON data and convert it to profile objects
 * Profiles are shuffled daily to give everyone equal visibility
 */
export const parseJSONToProfiles = async () => {
  try {
    const response = await fetch("/data.json");
    const data = await response.json();
    
    // Process data rows
    const profiles = data
      .filter((item) => item.Name && item.Name.trim() !== "") // Skip entries without names
      .map((item) => {
        const profile = {
          name: item.Name || "Anonymous",
          cohort: "AIGF Cohort 1", // Default cohort
          title: item["Current role"] || "",
          company: item["Place of work"] || "",
          location: item["Place of Work"] || "",
          experience:
            item["work Experience"] || item["Total work experience"] || "",
          consulting:
            item["What tags do you prefer us adding on website?"] || "",
          languages: item.Languages
            ? item.Languages.split(",")
                .map((lang) => lang.trim())
                .filter(Boolean)
            : [],
          hasValidImage: false, // Default to false
          linkedinUrl: "", // Initialize linkedinUrl property
        };
        
        // Handle LinkedIn URL
        if (item["LinkedIn profile link"]) {
          const linkedinUrl = item["LinkedIn profile link"].trim();
          profile.linkedinUrl = linkedinUrl.startsWith("http")
            ? linkedinUrl
            : `https://${linkedinUrl}`;
        }
        
        // Handle profile image - directly use AWS S3 links
        const imageUrl =
          item["Upload a professional headshot that we can use on our website"];
        if (imageUrl && imageUrl.trim()) {
          profile.imageUrl = imageUrl.trim();
            profile.hasValidImage = true;
        } else {
          profile.imageUrl = "/default-profile.jpg";
          profile.hasValidImage = false;
        }
        
        return profile;
      })
      // Filter out profiles without valid images
      .filter((profile) => profile.hasValidImage);
    
    // Shuffle profiles daily to give everyone equal visibility
    // Same order will be maintained for 24 hours, then shuffle again
    const shuffledProfiles = dailyShuffle(profiles);

    // console.log('Parsed profiles with images:', shuffledProfiles.map(p => ({ name: p.name, imageUrl: p.imageUrl, linkedinUrl: p.linkedinUrl })));
    return shuffledProfiles;
  } catch {
    // Error parsing JSON - return empty array
    return [];
  }
};
