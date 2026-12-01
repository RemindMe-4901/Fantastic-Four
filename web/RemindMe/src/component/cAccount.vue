<script setup>
import { ref } from 'vue'
import { createUserAccount } from "../api/cAccount.js";
import { useRouter } from 'vue-router';

const email = ref("");
const password = ref("");
const errorAccount = ref();
const router = useRouter()


async function handleCreate() {
    errorAccount.value = "";

    try {
    const { user, userCredential } = await createUserAccount(email.value, password.value);

    console.log("here", user, userCredential)

    if (user){
        router.push('/');
    }
    }
    catch(e){
        errorAccount.value = e.message;
        
    }

}
</script>

<template>
    <div class = "cAccount-page">
        <div class="cAccount-column">
            <div class="header-row">
                <h3>Enter the following information to create your account: </h3>
            </div> 

            <form @submit.prevent = "handleCreate">
                
                <label for = "email">Email:</label>
                <input
                    ype = "email"
                    id = "email"
                    v-model = "email"
                    placeholder = "Enter your email"
                    required
                />
                

                <label for = "password">Password:</label>
                <input
                    type = "password"
                    id = "password"
                    v-model = "password"
                    placeholder = "Enter your password"
                    required
                />

                <button class="submit-btn" type="submit">Create Account</button>
                
                <router-link to="/" class="login-link" custom v-slot="{ navigate }">
                    <button @click="navigate" class="login-btn" type="button">
                        Back to Login
                    </button>
                </router-link> 

                <!--<router-link to="/" class="login-link">
                    <button type="button" class="login-btn">
                        Back to Login
                    </button>
                </router-link>-->
            
            
            </form>

            <BModal
                v-if="errorAccount"
                :model-value="Boolean(errorAccount)"
                id="modal-center"
                centered
                title="Create account error"
                >
                <p class="my-4">{{ errorAccount}}</p>
            </BModal>
        </div>
    </div>

</template>

<style scoped>

.cAccount-page {
    min-height: 100vh;
    background-color: #fef7e5;
    padding: 60px 0;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.cAccount-column {
    width: 320px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.header-row {
    display: flex;
    align-items: baseline;
    justify-content: center;
    gap: 12px;
    margin-bottom: 32px;
}

h1 {
    color: #031926;
    font-size: 2.5rem;
    margin: 0;
}

.brand {
    color: #031926;
}

form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
}

input {
    width: 100%;
    padding: 10px 12px;
    font-size: 1rem;
    border: 1px solid #468189;
    border-radius: 4px;
    background-color: #FFFFFF;
    box-sizing: border-box;
    margin-bottom: 12px;
    text-align: left;
}

input:focus {
    outline: 2px solid #77ACA2;
    outline-offset: 1px;
}

.submit-btn {
    width: 100%;
    padding: 10px 24px;
    font-size: 1rem;
    background-color: #77ACA2;
    color: #ffffff;
    border: 1px solid #468189;
    border-radius: 4px;
    cursor: pointer;
    margin-top: 4px;
    text-align: center;
}

.submit-btn:disabled {
    opacity: 0.6;
    cursor: default;
}

.divider {
    width: 100%;
    height: 1px;
    background-color: #468189;
    margin: 40px 0;
}

.login-link {
    margin-top: 120px;
    text-decoration: none;
}

.login-btn {
    padding: 10px 24px;
    font-size: 1rem;
    background-color: #77ACA2;
    color: #ffffff;
    border: 1px solid #468189;
    border-radius: 4px;
    cursor: pointer;
}

.message {
    margin: 16px 0 0 0;
    padding: 10px 12px;
    border-radius: 4px;
    font-size: 0.95rem;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
}
.message.error {
    background: #fdecea;
    color: #b3261e;
    border: 1px solid #f5c6c2;
}
.message.success {
    background: #e7f5ea;
    color: #1e6b34;
    border: 1px solid #bfe3c8;
}

    .error {
        color : "red"
    }

</style>