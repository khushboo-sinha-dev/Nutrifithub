package com.fitness.nutrihub.nutrifithub.Entity;


import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class WaterLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer glasses;

    private LocalDate logDate;

    @ManyToOne
    private User user;

    public Long getId() { return id; }

    public Integer getGlasses() { return glasses; }

    public void setGlasses(Integer glasses) { this.glasses = glasses; }

    public LocalDate getLogDate() { return logDate; }

    public void setLogDate(LocalDate logDate) { this.logDate = logDate; }

    public User getUser() { return user; }

    public void setUser(User user) { this.user = user; }
}
