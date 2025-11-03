package com.fitnessApp.AiService.service;

import com.fitnessApp.AiService.model.Recommendation;
import com.fitnessApp.AiService.repository.RecommendationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    @Autowired
    private final  RecommendationRepository recommendationRepository;

    public List<Recommendation> getUserRecommendation(String userId){
        return recommendationRepository.findByUserId(userId);
    }

    public Recommendation getActivityRecommendation(String activityId){
        return recommendationRepository.findByActivityId(activityId).orElseThrow(()->new RuntimeException("No recommendation found for this activity"));
    }



}
