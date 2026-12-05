<#-- @ftlvariable name="post" type="ru.itmo.wp.domain.Post" -->
<#import "/spring.ftl" as spring>
<#import "commons.ftlh" as c>

<@c.page>
    <@c.post post=post/>
    <section class="comments">
        <h2>Comments</h2>
        <#list post.comments as comment>
            <div class="comment">
                <div class="information">${comment.user.login}, ${comment.creationTime}</div>
                <div class="comment-text">${comment.text}</div>
            </div>
        </#list>
        <#if user??>
            <form method="post" action="<@spring.url '/post/${post.id}'/>">
                <label for="text">Add a comment</label>
                <textarea id="text" name="text" required>${commentText!}</textarea>
                <#if commentError??><div class="error">${commentError}</div></#if>
                <button type="submit">Send</button>
            </form>
        </#if>
    </section>
</@c.page>
