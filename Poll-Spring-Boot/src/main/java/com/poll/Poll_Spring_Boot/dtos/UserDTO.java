package com.poll.Poll_Spring_Boot.dtos;

import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
}
